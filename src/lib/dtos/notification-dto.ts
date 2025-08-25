import { z } from "zod";
import {
  NotificationResponseSchema,
  DeleteNotificationRequestSchema,
  FilterNotificationRequestSchema,
  GetNotificationsRequestSchema,
  MarkNotificationReadRequestSchema,
  UnreadCountResponseSchema,
} from "../validations/notification-validation";

export type NotificationRequest = {
  source_user_id: number;
  type: string;
  title: string;
  message: string;
  redirect_url: string | null;
};
// Types inferred from Zod schemas
export type NotificationResponse = z.infer<typeof NotificationResponseSchema>;
export type GetNotificationsRequest = z.infer<
  typeof GetNotificationsRequestSchema
>;
export type FilterNotificationRequest = z.infer<
  typeof FilterNotificationRequestSchema
>;
export type MarkNotificationReadRequest = z.infer<
  typeof MarkNotificationReadRequestSchema
>;
export type DeleteNotificationRequest = z.infer<
  typeof DeleteNotificationRequestSchema
>;
export type UnreadCountResponse = z.infer<typeof UnreadCountResponseSchema>;
