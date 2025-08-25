import { z } from "zod";

const NotificationResponseSchema = z.object({
  notification_id: z.number().int().positive(),
  source_user_id: z.number().int().positive(),
  type: z.string(),
  title: z.string(),
  message: z.string(),
  redirect_url: z.string().nullable(),
  is_read: z.boolean(),
  created_at: z.string().datetime(), // ISO 8601 string
});

const FilterNotificationRequestSchema = z.object({
  field: z.enum(["type", "is_read", "created_at"]),
  op: z.enum(["equal", "gt", "gte", "lt", "lte"]),
  value: z.any(), // Value bisa string, boolean, atau tanggal
});

const GetNotificationsRequestSchema = z.object({
  fields: z
    .array(
      z.enum([
        "notification_id",
        "source_user_id",
        "type",
        "title",
        "message",
        "redirect_url",
        "is_read",
        "created_at",
      ])
    )
    .optional(),
  filters: z.array(FilterNotificationRequestSchema).optional(),
  sort_by: z.enum(["created_at", "created_at_desc"]).optional(),
  page: z.number().int().min(1),
  limit: z.number().int().min(1).max(100),
});

const MarkNotificationReadRequestSchema = z.object({
  notification_ids: z.array(z.number().int().positive()),
});

const DeleteNotificationRequestSchema = z.object({
  notification_ids: z.array(z.number().int().positive()),
});

const UnreadCountResponseSchema = z.object({
  count: z.number().int().nonnegative(),
});

export {
  NotificationResponseSchema,
  FilterNotificationRequestSchema,
  GetNotificationsRequestSchema,
  MarkNotificationReadRequestSchema,
  DeleteNotificationRequestSchema,
  UnreadCountResponseSchema,
};
