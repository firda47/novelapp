import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
import {
  DeleteNotificationRequest,
  GetNotificationsRequest,
  MarkNotificationReadRequest,
  NotificationResponse,
  UnreadCountResponse,
} from "../dtos/notification-dto";

export interface NotificationRepository {
  getNotifications(
    cookies: CookiesInstance,
    request: GetNotificationsRequest,
    session: Session
  ): Promise<APIResponse<NotificationResponse[] | null>>;

  markNotificationsRead(
    cookies: CookiesInstance,
    request: MarkNotificationReadRequest,
    session: Session
  ): Promise<APIResponse<null>>;
  markAllNotificationsRead(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<null>>;

  deleteNotifications(
    cookies: CookiesInstance,
    request: DeleteNotificationRequest,
    session: Session
  ): Promise<APIResponse<null>>;

  getUnreadCount(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UnreadCountResponse | null>>;
}
