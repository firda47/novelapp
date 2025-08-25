"use client";
import { useCallback, useEffect, useState, useTransition } from "react";
import {
  Bell,
  BellDot,
  CheckCircle2,
  HelpCircle,
  MailCheck,
  SearchIcon,
  Send,
  TicketX,
  XCircle,
} from "lucide-react";
import { EmptyState } from "../views/reviewed/EmptyComponent";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  GetNotificationsRequest,
  NotificationResponse,
} from "@/src/lib/dtos/notification-dto";
import {
  deleteNotifications,
  getNotifications,
  markAllNotificationsRead,
  markNotificationsRead,
} from "@/src/lib/services/server/notification-service";
import { toast } from "sonner";
import { Dropdown } from "../ui/dropdown/Dropdown";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useNotificationContext } from "@/src/context/NotificationContext";
import { AnimatePresence, motion } from "framer-motion";
import LoadingIndicator from "../ui/loading/LoadingIndicator";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CardDemo } from "../views/notification/CardNotification";
import { Session } from "next-auth";
import {
  deleteNotificationAction,
  getNotificationsAction,
  markAllNotificationsReadAction,
  markNotificationsReadAction,
} from "@/src/lib/action/notification-action";
import { Button } from "@/components/ui/button";
import UserDropdownSkeleton from "../skeleton/UserDropdownSkeleton";

interface NotificationsClientProps {
  initialNotifications: NotificationResponse[];
  // accessToken: string;
  initialPage: number;
  initialLimit: number;
}
const TimeAgoCell = dynamic(
  () => import("@/src/components/atoms/TimeAgoCell"),
  {
    ssr: false,
  }
);

// ![NEW]
export default function NotificationDropdown({
  children,
  session,
}: {
  children?: React.ReactNode;
  session: Session;
}) {
  const router = useRouter();
  const accessToken = session?.accessToken as string;
  const {
    notifications,
    setNotifications,
    notifying,
    setNotifying,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotificationContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleMarkAsRead = useCallback(
    (notificationId: number) => {
      startTransition(async () => {
        const request = { notification_ids: [notificationId] };
        const response = await markNotificationsReadAction(request, session);

        if (response.status === "success") {
          markAllAsRead();
          setNotifying(
            notifications.some(
              (n) => n.notification_id !== notificationId && !n.is_read
            )
          );
          toast.success("Notification marked as read");
        } else {
          toast.error(
            response.message || "Failed to mark notification as read"
          );
          if (response.status_code === 401) {
            router.push("/signin");
          }
        }
      });
    },
    [accessToken, router, setNotifications, setNotifying, notifications]
  );

  const handleDelete = useCallback(
    (notificationId: number) => {
      startTransition(async () => {
        const request = { notification_ids: [notificationId] };
        const response = await deleteNotificationAction(request, session);

        if (response.status === "success") {
          deleteNotification(notificationId);
          setNotifying(
            notifications.some(
              (n) => n.notification_id !== notificationId && !n.is_read
            )
          );
          toast.success("Notification deleted");
        } else {
          toast.error(response.message || "Failed to delete notification");
          if (response.status_code === 401) {
            router.push("/signin");
          }
        }
      });
    },
    [accessToken, router, setNotifications, setNotifying, notifications]
  );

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
        if (response.status_code === 401) {
          router.push("/signin");
        }
      }
    });
  }, [accessToken, router, setNotifications, setNotifying]);

  function toggleDropdown() {
    setIsOpen((prev) => !prev);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  useEffect(() => {
    setNotifying(notifications.some((n) => !n.is_read));
  }, [notifications]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
        // onClick={handleClick}
        className="relative flex items-center justify-center text-gray-500 transition-colors bg-white border border-gray-200 rounded-full hover:text-dark-900 h-11 w-11 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
      >
        {children ? (
          children
        ) : (
          <Button variant={"ghost"}>
            <span
              className={`absolute right-0 top-0.5 z-10 h-2 w-2 rounded-full bg-orange-400 ${!notifying ? "hidden" : "flex"}`}
            >
              <span className="absolute inline-flex w-full h-full bg-orange-400 rounded-full opacity-75 animate-ping"></span>
            </span>

            <Bell />
          </Button>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        {isPending ? <UserDropdownSkeleton /> : <CardDemo session={session} />}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export const getEnhancedNotificationIcon = (type: string) => {
  const iconConfig = {
    submission_approved: {
      icon: <CheckCircle2 className="h-5 w-5" />,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-900/20",
    },
    submission_rejected: {
      icon: <XCircle className="h-5 w-5" />,
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-100 dark:bg-red-900/20",
    },
    submission_needs_clarification: {
      icon: <HelpCircle className="h-5 w-5" />,
      color: "text-yellow-600 dark:text-yellow-400",
      bg: "bg-yellow-100 dark:bg-yellow-900/20",
    },
    submission_submitted: {
      icon: <Send className="h-5 w-5" />,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-900/20",
    },
    default: {
      icon: <Bell className="h-5 w-5" />,
      color: "text-gray-600 dark:text-gray-400",
      bg: "bg-gray-100 dark:bg-gray-800",
    },
  };

  const config =
    iconConfig[type as keyof typeof iconConfig] || iconConfig.default;

  return (
    <div
      className={`flex h-8 w-8 items-center justify-center rounded-full ${config.bg} ${config.color}`}
    >
      {config.icon}
    </div>
  );
};
