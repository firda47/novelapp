import { BellRing, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { memo, useCallback, useEffect, useTransition } from "react";
import { useNotificationContext } from "@/src/context/NotificationContext";
import { markAllNotificationsRead } from "@/src/lib/services/server/notification-service";
import { toast } from "sonner";
import Link from "next/link";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
import {
  getNotificationsAction,
  markAllNotificationsReadAction,
} from "@/src/lib/action/notification-action";
import { SessionProps } from "@/src/types";
import { useRouter } from "next/navigation";
import {
  GetNotificationsRequest,
  NotificationResponse,
} from "@/src/lib/dtos/notification-dto";
import { SidebarMenuSkeleton } from "@/components/ui/sidebar";

type CardProps = React.ComponentProps<typeof Card>;

type CardDemoProps = CardProps & SessionProps;

export function CardDemo({ className, session, ...props }: CardDemoProps) {
  const {
    notifications,
    setNotifications,
    notifying,
    setNotifying,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotificationContext();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const handleMarkAllAsRead = useCallback(() => {
    startTransition(async () => {
      const response = await markAllNotificationsReadAction(session);

      if (response.status === "success") {
        markAllAsRead();
        setNotifying(false);
        toast.success("All notifications marked as read");
      } else {
        toast.error(
          response.message || "Failed to mark all notifications as read"
        );
      }
    });
  }, [session, markAllAsRead, setNotifying]);
  const fetchNotifications = useCallback(async () => {
    if (!session) return;

    const request: GetNotificationsRequest = {
      fields: [
        "notification_id",
        "source_user_id",
        "type",
        "title",
        "message",
        "redirect_url",
        "is_read",
        "created_at",
      ],
      filters: [],
      sort_by: "created_at_desc",
      page: 1,
      limit: 5,
    };

    const response = await getNotificationsAction(request, session);

    if (response.status === "success" && response.payload.data) {
      setNotifications(response.payload.data);
      setNotifying(response.payload.data.some((n) => !n.is_read));
    } else {
      toast.error(response.message || "Failed to fetch notifications");
      if (response.status_code === 401) {
        router.push("/signin");
      }
    }
  }, [session, router, setNotifications, setNotifying]);

  useEffect(() => {
    if (notifications.length === 0) {
      startTransition(() => {
        fetchNotifications();
      });
    }
  }, [notifications]);

  return (
    <Card className={cn("w-[380px]", className)} {...props}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          You have {notifications.filter((n) => !n.is_read).length} unread
          messages.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {isPending ? (
          <SidebarMenuSkeleton />
        ) : (
          <NotficationsPreview notifications={notifications} />
        )}
        <NotficationsPreview notifications={notifications} />
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        {notifications.length !== 0 &&
          notifications.some((n) => !n.is_read) && (
            <Button
              onClick={handleMarkAllAsRead}
              className="w-full"
              disabled={isPending}
            >
              <Check className="mr-2 h-4 w-4" />
              Mark all as read
            </Button>
          )}
        <Button
          //   onClick={handleMarkAllAsRead}
          asChild
          className="w-full"
          disabled={isPending}
        >
          <Link href={"/dashboard/notifications/read"}>
            <DynamicLoadingIndicator>
              <BellRing className="mr-2 h-4 w-4" />
            </DynamicLoadingIndicator>
            View all
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

const NotficationsPreview = memo(
  ({ notifications }: { notifications: NotificationResponse[] }) => (
    <>
      {notifications.length === 0 ? (
        <p className="text-sm text-muted-foreground">No notifications.</p>
      ) : (
        notifications.map((notification, index) => (
          <NotificationCard
            key={index}
            index={index}
            notification={notification}
          />
        ))
      )}
    </>
  )
);
const NotificationCard = memo(
  ({
    index,
    notification,
  }: {
    index: number;
    notification: NotificationResponse;
  }) => (
    <div
      key={index}
      className="mb-4 grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0"
    >
      <span
        className={cn(
          "flex h-2 w-2 translate-y-1 rounded-full",
          notification.is_read ? "bg-gray-300" : "bg-sky-500"
        )}
      />
      <div className="space-y-1">
        <p className="text-sm font-medium leading-none">{notification.title}</p>
        <p className="text-sm text-muted-foreground">{notification.message}</p>
      </div>
    </div>
  )
);
