"use server";

import { cookies } from "next/headers";
import { newNotificationModules } from "../config/supabase/modules/notifications_modules";
import {
  DeleteNotificationRequest,
  GetNotificationsRequest,
  MarkNotificationReadRequest,
} from "../dtos/notification-dto";
import { newNotificationRepository } from "../repository/notification-repository";
import { Session } from "next-auth";

export async function getNotificationsAction(
  params: GetNotificationsRequest,
  session: Session
) {
  // console.log("Fetch Notifications Called");
  const repo = newNotificationRepository();

  return await repo.getNotifications(cookies(), params, session);
}
export async function markNotificationsReadAction(
  data: MarkNotificationReadRequest,
  session: Session
) {
  const repo = newNotificationRepository();
  return await repo.markNotificationsRead(cookies(), data, session);
}

export async function markAllNotificationsReadAction(session: Session) {
  const repo = newNotificationRepository();
  return await repo.markAllNotificationsRead(cookies(), session);
}

export async function deleteNotificationAction(
  request: DeleteNotificationRequest,
  session: Session
) {
  const repo = newNotificationRepository();
  return await repo.deleteNotifications(cookies(), request, session);
}
