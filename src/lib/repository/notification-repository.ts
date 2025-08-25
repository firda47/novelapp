import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import {
  NotificationResponse,
  MarkNotificationReadRequest,
  UnreadCountResponse,
  GetNotificationsRequest,
  DeleteNotificationRequest,
} from "../dtos/notification-dto";
import { NotificationRepository } from "../interface/notification-interface";
import { Session } from "next-auth";
import {
  getNotifications as getNotificationsRest,
  markAllNotificationsRead as markAllNotificationsReadRest,
  deleteNotifications as deleteNotificationsRest,
  getUnreadCount as getUnreadCountRest,
  markNotificationsRead as markNotificationsReadRest,
} from "../services/server/notification-service";

import {
  getNotificationsDynamic as getNotificationsSupabase,
  markAllNotificationsRead as markAllNotificationsReadSupabase,
  deleteNotifications as deleteNotificationsSupabase,
  getUnreadCount as getUnreadCountSupabase,
  markNotificationsRead as markNotificationsReadSupabase,
} from "../services/server/notification-supabase-service";
import { MODE } from "../config/config";
import { withCache } from "@/src/utils/withCache";

export class RestNotificationRepository implements NotificationRepository {
  async getNotifications(
    cookies: CookiesInstance,
    request: GetNotificationsRequest,

    session: Session
  ): Promise<APIResponse<NotificationResponse[] | null>> {
    return await getNotificationsRest(request, session.accessToken!);
  }
  async markNotificationsRead(
    cookies: CookiesInstance,
    request: MarkNotificationReadRequest,
    session: Session
  ): Promise<APIResponse<null>> {
    return await markNotificationsReadRest(request, session.accessToken!);
  }
  async markAllNotificationsRead(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<null>> {
    return await markAllNotificationsReadRest(session.accessToken!);
  }
  async deleteNotifications(
    cookies: CookiesInstance,
    request: DeleteNotificationRequest,
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteNotificationsRest(request, session.accessToken!);
  }
  getUnreadCount(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UnreadCountResponse | null>> {
    throw new Error("Method not implemented.");
  }
}

export class SupabaseNotificationRepository implements NotificationRepository {
  async getNotifications(
    cookies: CookiesInstance,
    data: GetNotificationsRequest,
    session: Session
  ): Promise<APIResponse<NotificationResponse[] | null>> {
    return await getNotificationsSupabase(cookies, data, session);
    // return withCache(
    //   () => getNotificationsSupabase(cookies, data, session),
    //   ["notifications", `user_${session.user.user_id}`],
    //   ["notifications_dynamic"]
    // );
  }

  async markNotificationsRead(
    cookies: CookiesInstance,
    data: MarkNotificationReadRequest,
    session: Session
  ): Promise<APIResponse<null>> {
    return markNotificationsReadSupabase(cookies, data, session);
  }

  async markAllNotificationsRead(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<null>> {
    return markAllNotificationsReadSupabase(cookies, session);
  }

  async deleteNotifications(
    cookies: CookiesInstance,
    data: DeleteNotificationRequest,
    session: Session
  ): Promise<APIResponse<null>> {
    return deleteNotificationsSupabase(cookies, data, session);
  }

  async getUnreadCount(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UnreadCountResponse | null>> {
    return withCache(
      () => getUnreadCountSupabase(cookies, session),
      ["unread_count", `user_${session.user.user_id}`],
      ["unread_count"]
    );
  }
}

export function newNotificationRepository() {
  if (MODE === "supabase") return new SupabaseNotificationRepository();
  return new RestNotificationRepository();
}
