"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { NotificationResponse } from "../lib/dtos/notification-dto";
interface NotificationContextType {
  notifications: NotificationResponse[];
  setNotifications: React.Dispatch<
    React.SetStateAction<NotificationResponse[]>
  >;
  notifying: boolean;
  setNotifying: (notifying: boolean) => void;
  markAsRead: (notificationID: number) => void;
  markAllAsRead: () => void;
  deleteNotification: (notificationID: number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationResponse[]>(
    []
  );
  const [notifying, setNotifying] = useState(false);
  const markAsRead = useCallback(
    (notificationID: number) => {
      setNotifications((prevNotifications) =>
        prevNotifications.map((notification) => {
          if (notification.notification_id === notificationID) {
            return { ...notification, is_read: true };
          }
          return notification;
        })
      );
    },
    [notifications]
  );
  const markAllAsRead = useCallback(() => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) => {
        return { ...notification, is_read: true };
      })
    );
  }, [notifications]);
  const deleteNotification = useCallback(
    (notificationID: number) => {
      setNotifications((prevNotifications) =>
        prevNotifications.filter(
          (notification) => notification.notification_id !== notificationID
        )
      );
    },
    [notifications]
  );
  return (
    <NotificationContext.Provider
      value={{
        deleteNotification,
        markAllAsRead,
        markAsRead,
        notifications,
        setNotifications,
        notifying,
        setNotifying,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotificationContext must be used within a NotificationProvider"
    );
  }
  return context;
}
