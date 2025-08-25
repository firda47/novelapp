"use client";

import { useState, useTransition, useCallback, useEffect, memo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useNotificationContext } from "@/src/context/NotificationContext";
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
import { Button } from "@/components/ui/button";
import { EmptyState } from "../reviewed/EmptyComponent";
import TimeAgoCell from "../../atoms/TimeAgoCell";
import {
  AlertCircle,
  Bell,
  BellOff,
  Check,
  CheckCircle,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Link,
  Mail,
  MoreHorizontal,
  Trash2,
  XCircle,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";
import { SessionProps } from "@/src/types";
import {
  deleteNotificationAction,
  getNotificationsAction,
  markAllNotificationsReadAction,
  markNotificationsReadAction,
} from "@/src/lib/action/notification-action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ListNotificationsProps = SessionProps & {
  initialNotifications: NotificationResponse[];
  accessToken: string;
  initialPage: number;
  initialLimit: number;
  notificationStatus: "read" | "unread";
};

export default function ListNotifications({
  initialNotifications,
  accessToken,
  initialPage,
  initialLimit,
  notificationStatus,
  session,
}: ListNotificationsProps) {
  const router = useRouter();
  const {
    notifications: contextNotifications,
    setNotifications,
    setNotifying,
  } = useNotificationContext();
  const [notifications, setLocalNotifications] =
    useState<NotificationResponse[]>(initialNotifications);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [isAlreadyInitialized, setIsAlreadyInitialized] = useState(false);
  // Sinkronkan initialNotifications dengan Context

  const fetchNotifications = useCallback(
    async (page: number, limit: number) => {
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
        filters: [
          {
            field: "is_read",
            op: "equal",
            value: notificationStatus === "read",
          },
        ],
        sort_by: "created_at_desc",
        page,
        limit,
      };

      const response = await getNotificationsAction(request, session);

      if (response.status === "success" && response.payload.data) {
        setLocalNotifications(response.payload.data);
        // Update Context
        setNotifications((prev: NotificationResponse[]) => {
          const updated: NotificationResponse[] = prev.filter(
            (n) => n.is_read !== (notificationStatus === "read")
          );
          return [...updated, ...(response.payload.data ?? [])];
        });
        setNotifying(notifications.some((n) => !n.is_read));
        // Asumsi pagination (sesuaikan jika API mendukung total_pages)
        setTotalPages(response.payload.data.length === limit ? page + 1 : page);
        setHasNextPage(response.payload.data.length === limit);
      } else {
        toast.error(response.message || "Failed to fetch notifications");
        if (response.status_code === 401) {
          router.push("/signin");
        }
      }
    },
    [accessToken, router, notificationStatus, setNotifications, setNotifying]
  );

  const handlePageChange = (page: number) => {
    startTransition(() => {
      setCurrentPage(page);
      fetchNotifications(page, pageSize);
    });
  };

  const handlePageSizeChange = (newPageSize: number) => {
    startTransition(() => {
      setPageSize(newPageSize);
      setCurrentPage(1);
      fetchNotifications(1, newPageSize);
    });
  };

  const handleMarkAsRead = useCallback(
    (notificationId: number) => {
      startTransition(async () => {
        const request = { notification_ids: [notificationId] };
        const response = await markNotificationsReadAction(request, session);

        if (response.status === "success") {
          setLocalNotifications((prev) =>
            prev.map((n) =>
              n.notification_id === notificationId ? { ...n, is_read: true } : n
            )
          );
          setNotifications((prev) =>
            prev.map((n) =>
              n.notification_id === notificationId ? { ...n, is_read: true } : n
            )
          );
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
    [accessToken, router, setNotifications, setNotifying]
  );

  const handleDelete = useCallback(
    (notificationId: number) => {
      startTransition(async () => {
        const request = { notification_ids: [notificationId] };
        const response = await deleteNotificationAction(request, session);

        if (response.status === "success") {
          setLocalNotifications((prev) =>
            prev.filter((n) => n.notification_id !== notificationId)
          );
          setNotifications((prev) =>
            prev.filter(
              (n: NotificationResponse) => n.notification_id !== notificationId
            )
          );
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
    [accessToken, router, notifications, setNotifications, setNotifying]
  );

  const handleMarkAllAsRead = useCallback(() => {
    startTransition(async () => {
      const response = await markAllNotificationsReadAction(session);

      if (response.status === "success") {
        setLocalNotifications((prev) =>
          prev.map((n) => ({ ...n, is_read: true }))
        );
        setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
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
  useEffect(() => {
    if (!isAlreadyInitialized) {
      setNotifications((prev: NotificationResponse[]) => {
        const updated: NotificationResponse[] = prev.filter(
          (n) => n.is_read !== (notificationStatus === "read")
        );
        return [...updated, ...initialNotifications];
      });
      setNotifying(contextNotifications.some((n) => !n.is_read));
      setIsAlreadyInitialized(true);
    } else {
      return;
    }
  }, [
    initialNotifications,
    notificationStatus,
    setNotifications,
    setNotifying,
    contextNotifications,
  ]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-sm text-muted-foreground">
            {notificationStatus === "unread"
              ? "Unread notifications"
              : "All notifications"}
          </p>
        </div>

        {notifications.length > 0 && notificationStatus === "unread" && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleMarkAllAsRead}
            disabled={isPending || notifications.every((n) => n.is_read)}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              isPending || notifications.every((n) => n.is_read)
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            <Check className="h-4 w-4" />
            Mark All as Read
          </motion.button>
        )}
      </div>

      {/* Notifications List */}
      <div className="flex-1 space-y-3">
        {notifications.length === 0 ? (
          <EmptySection notificationStatus={notificationStatus} />
        ) : (
          <AnimatePresence>
            {notifications.map((notification) => (
              <NotificationsCard
                handleDelete={handleDelete}
                handleMarkAsRead={handleMarkAsRead}
                key={notification.notification_id}
                notification={notification}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Pagination - Moved to bottom */}
      {notifications.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 border-t"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(1)}
                disabled={isPending || currentPage === 1}
                className="h-9 w-9 p-0"
              >
                <ChevronFirst className="h-4 w-4" />
                <span className="sr-only">First page</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={isPending || currentPage === 1}
                className="h-9 w-9 p-0"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Previous page</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={isPending || !hasNextPage}
                className="h-9 w-9 p-0"
              >
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Next page</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(totalPages)}
                disabled={
                  isPending || currentPage === totalPages || !hasNextPage
                }
                className="h-9 w-9 p-0"
              >
                <ChevronLast className="h-4 w-4" />
                <span className="sr-only">Last page</span>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Enhanced notification icon component

const EmptySection = memo(({ notificationStatus }: any) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center py-12 text-center"
  >
    <BellOff className="h-12 w-12 text-gray-400 mb-4" />
    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
      No {notificationStatus} notifications
    </h3>
    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
      You're all caught up!
    </p>
  </motion.div>
));

const NotificationsCard = memo(
  ({
    notification,
    handleMarkAsRead,
    handleDelete,
  }: {
    notification: NotificationResponse;
    handleMarkAsRead: (notificationId: number) => void;
    handleDelete: (notificationId: number) => void;
  }) => (
    <motion.div
      key={notification.notification_id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
      className={`rounded-xl border border-gray-200 bg-white p-4 shadow-xs transition-all dark:border-gray-700 dark:bg-gray-800 ${
        notification.is_read
          ? "opacity-80 hover:opacity-100"
          : "ring-1 ring-blue-500/20"
      }`}
    >
      <div className="flex gap-4">
        {/* Notification Icon */}
        <div className="relative flex-shrink-0">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              notification.is_read
                ? "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            }`}
          >
            {getEnhancedNotificationIcon(notification.type)}
          </div>
          {!notification.is_read && (
            <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white dark:ring-gray-800" />
          )}
        </div>

        {/* Notification Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`text-sm font-medium ${
                notification.is_read
                  ? "text-gray-700 dark:text-gray-300"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {notification.title}
            </h3>
            <div className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
              <TimeAgoCell date={notification.created_at} />
            </div>
          </div>

          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            {notification.message}
          </p>

          {/* Actions */}
          <div className="mt-3 flex items-end gap-2">
            {/* <DropdownMenu> */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                <DropdownMenuItem
                  onClick={() => handleMarkAsRead(notification.notification_id)}
                  className="text-sm flex flex-row"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {notification.is_read ? "Mark Unread" : "Mark Read"}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleDelete(notification.notification_id)}
                  className="flex flex-row text-sm text-red-600 focus:text-red-600 dark:text-red-400"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* </DropdownMenu> */}
          </div>
        </div>
      </div>
    </motion.div>
  )
);
function getEnhancedNotificationIcon(type: string) {
  const iconMap = {
    submission_approved: {
      icon: <CheckCircle className="h-5 w-5" />,
      color: "text-green-600 dark:text-green-400",
    },
    submission_rejected: {
      icon: <XCircle className="h-5 w-5" />,
      color: "text-red-600 dark:text-red-400",
    },
    submission_needs_clarification: {
      icon: <AlertCircle className="h-5 w-5" />,
      color: "text-yellow-600 dark:text-yellow-400",
    },
    submission_submitted: {
      icon: <Mail className="h-5 w-5" />,
      color: "text-blue-600 dark:text-blue-400",
    },
    default: {
      icon: <Bell className="h-5 w-5" />,
      color: "text-gray-600 dark:text-gray-400",
    },
  };

  const { icon, color } =
    iconMap[type as keyof typeof iconMap] || iconMap.default;
  return <span className={color}>{icon}</span>;
}
