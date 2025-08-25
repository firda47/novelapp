import { z } from "zod";

export const UserQuerysFilterSchema = z
  .object({
    field: z.enum(
      [
        "user_id",
        "display_name",
        "email",
        "created_at",
        "updated_at",
        "deleted_at",
        "photo_url",
        "role",
        "coins",
        "last_reading",
        "last_viewed",
        "fcm_token",
        "account_status",
        "bookmark_count",
        "referral_code",
        "uid_supa",
        "age",
        "country",
        "gender",
        "country_code",
        "weekly_package",
        "monthly_package",
        "yearly_package",
        "payment_beginner",
        "payment_event",
      ],
      {
        message: "Field must be a valid column from user_profiles table",
      }
    ),
    op: z.enum(["equal", "gt", "gte", "lt", "lte", "contains"], {
      message: "Operator must be one of: equal, gt, gte, lt, lte, contains",
    }),
    value: z.any(),
  })
  .refine(
    (data) => {
      if (
        [
          "display_name",
          "email",
          "photo_url",
          "fcm_token",
          "referral_code",
          "uid_supa",
          "country",
          "country_code",
        ].includes(data.field) &&
        !["equal", "contains"].includes(data.op)
      ) {
        return false;
      }
      if (
        [
          "weekly_package",
          "monthly_package",
          "yearly_package",
          "payment_beginner",
          "payment_event",
          "role",
          "account_status",
          "gender",
        ].includes(data.field) &&
        data.op !== "equal"
      ) {
        return false;
      }
      return true;
    },
    {
      message: "Invalid operator for the specified field",
    }
  );

// Define the request schema
export const GetUsersRequestSchema = z.object({
  fields: z
    .array(
      z.enum([
        "user_id",
        "display_name",
        "email",
        "created_at",
        "updated_at",
        "deleted_at",
        "photo_url",
        "role",
        "coins",
        "last_reading",
        "last_viewed",
        "fcm_token",
        "account_status",
        "bookmark_count",
        "referral_code",
        "uid_supa",
        "age",
        "country",
        "gender",
        "country_code",
        "weekly_package",
        "monthly_package",
        "yearly_package",
        "payment_beginner",
        "payment_event",
      ])
    )
    .optional(),
  filters: z.array(UserQuerysFilterSchema).optional(),
  sort_by: z
    .enum([
      "created_at",
      "created_at_desc",
      "updated_at",
      "updated_at_desc",
      "coins",
      "coins_desc",
      "bookmark_count",
      "bookmark_count_desc",
      "age",
      "age_desc",
    ])
    .optional(),
  page: z.number().int().gte(1, { message: "Page must be >= 1" }),
  limit: z
    .number()
    .int()
    .gte(1)
    .lte(100, { message: "Limit must be between 1 and 100" }),
});

export const UpdateUserRequestSchema = z
  .object({
    display_name: z
      .string()
      .min(2)
      .max(28, { message: "Display name must be between 2 and 28 characters" })
      .optional(),
    email: z.string().email({ message: "Invalid email address" }).optional(),
    photo_url: z.string().url({ message: "Invalid URL format" }).optional(),
    fcm_token: z.string().optional(),
    role: z
      .enum(["user", "admin"], { message: "Role must be one of: user, admin" })
      .optional(),
    old_password: z
      .string()
      .min(4)
      .max(50, { message: "Old password must be between 4 and 50 characters" })
      .optional(),
    new_password: z
      .string()
      .min(4)
      .max(50, { message: "New password must be between 4 and 50 characters" })
      .refine((val) => /[0-9]/.test(val), {
        message: "New password must contain at least one number",
      })
      .refine((val) => /[a-z]/.test(val), {
        message: "New password must contain at least one lowercase letter",
      })
      .optional(),
  })
  .refine(
    (data) => {
      if (data.old_password && !data.new_password) {
        return false;
      }
      return true;
    },
    {
      message: "new_password is required when old_password is provided",
      path: ["new_password"],
    }
  )
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });
export const GetUsersByIDsRequestSchema = z.object({
  user_ids: z
    .array(z.number().int().gt(0, { message: "User ID must be > 0" }))
    .max(100, { message: "Maximum 100 user IDs allowed" }),
  fields: z
    .array(
      z.enum([
        "user_id",
        "display_name",
        "email",
        "photo_url",
        "coins",
        "created_at",
        "updated_at",
        "bookmark_count",
        "account_status",
        "role",
      ])
    )
    .optional(),
  page: z.number().int().gte(1, { message: "Page must be >= 1" }),
  limit: z
    .number()
    .int()
    .gte(1)
    .lte(100, { message: "Limit must be between 1 and 100" }),
});

export const UpdateUserRoleRequestSchema = z.object({
  user_ids: z.array(z.number().int().gt(0, { message: "User ID must be > 0" })),
  role: z.enum(["user", "admin", "creator"], {
    message: "Role must be one of: user, admin, official",
  }),
});

// Response Schemas
export const UserDynamicResponseSchema = z.object({
  user_id: z.number().int(),
  display_name: z.string().nullable(),
  email: z.string().nullable(),
  created_at: z.string().datetime().nullable(),
  photo_url: z.string().nullable(),
  role: z.enum(["user", "admin", "official"]).nullable(),
  coins: z.number().int().nullable(),
  fcm_token: z.string().nullable(),
  account_status: z.string().nullable(),
  updated_at: z.string().datetime().nullable(),
  is_anonymous: z.boolean().nullable(),
  bookmark_count: z.number().int().nullable(),
  last_viewed: z.number().int().nullable(),
});

export const FailedUpdateSchema = z.object({
  user_id: z.number().int(),
  reason: z.string(),
});

export const UpdateUserRoleResponseSchema = z.object({
  successful: z.array(z.number().int()),
  failed: z.array(FailedUpdateSchema),
});

export const PaginationSchema = z.object({
  total: z.number().int(),
  page: z.number().int(),
  limit: z.number().int(),
  total_pages: z.number().int(),
});

// API Response Wrapper

// New schemas for statistics and settings
export const StatisticsRequestSchema = z
  .object({
    period: z.enum(["monthly", "quarterly", "yearly", "custom", "all_time"]),
    start_date: z.string().datetime().optional(),
    end_date: z.string().datetime().optional(),
    novel_id: z.number().positive().optional(),
  })
  .refine(
    (data) => {
      if (data.period === "custom") {
        return data.start_date && data.end_date;
      }
      return true;
    },
    {
      message: "start_date and end_date are required when period is custom",
      path: ["start_date", "end_date"],
    }
  );

export const TotalStatisticsResponseSchema = z.object({
  total_coins: z.number().nonnegative(),
  total_transactions: z.number().nonnegative(),
  total_novels: z.number().nonnegative(),
  period_start: z.string().datetime(),
  period_end: z.string().datetime(),
});

export const NovelStatisticsResponseSchema = z.object({
  novel_id: z.number().positive(),
  title: z.string(),
  total_coins: z.number().nonnegative(),
  total_transactions: z.number().nonnegative(),
  total_chapters: z.number().nonnegative(),
  period_start: z.string().datetime(),
  period_end: z.string().datetime(),
});

export type NovelStatisticsResponse = z.infer<
  typeof NovelStatisticsResponseSchema
>;

export const TrendsResponseSchema = z.object({
  period: z.string(),
  total_coins: z.number().nonnegative(),
  year: z.number().positive(),
  month: z.number().min(0).max(12),
});

export const TeamInfoSchema = z.object({
  team_id: z.number().positive(),
  team_name: z.string(),
});

export const RevenueVisibilitySchema = z.enum([
  "none",
  "total-only",
  "detailed",
]);
export const RevenueDetailLevelSchema = z.enum([
  "monthly",
  "quarterly",
  "yearly",
]);
export const NotificationTypeSchema = z.enum(["all", "mentions", "none"]);

export const PortfolioResponseSchema = z.object({
  user_id: z.number().positive(),
  display_name: z.string(),
  total_statistics: TotalStatisticsResponseSchema.nullable(),
  novel_statistics: z.array(NovelStatisticsResponseSchema).optional(),
  top_novels: z.array(NovelStatisticsResponseSchema).optional(),
  team: TeamInfoSchema.nullable(),
  revenue_visibility: RevenueVisibilitySchema,
});

export const UserSettingsRequestSchema = z.object({
  notification_settings_type: NotificationTypeSchema,
  mobile_notifications: z.boolean(),
  communication_emails: z.boolean(),
  social_emails: z.boolean(),
  marketing_emails: z.boolean(),
  security_emails: z.boolean(),
  enable_share: z.boolean(),
  revenue_visibility: RevenueVisibilitySchema,
  revenue_detail_level: RevenueDetailLevelSchema,
  show_top_novels: z.boolean(),
  show_team: z.boolean(),
  time_zone: z.string().min(1, { message: "Time zone is required" }),
});

export const UserSettingsResponseSchema = z.object({
  notification_settings_type: NotificationTypeSchema,
  mobile_notifications: z.boolean(),
  communication_emails: z.boolean(),
  social_emails: z.boolean(),
  marketing_emails: z.boolean(),
  security_emails: z.boolean(),
  enable_share: z.boolean(),
  revenue_visibility: RevenueVisibilitySchema,
  revenue_detail_level: RevenueDetailLevelSchema,
  show_top_novels: z.boolean(),
  show_team: z.boolean(),
  time_zone: z.string(),
});
