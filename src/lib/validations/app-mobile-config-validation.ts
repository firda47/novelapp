import { z } from "zod";

// Request Schemas
export const ApplicationMobileConfigRequestSchema = z.object({
  app_url: z.string().url({ message: "Must be a valid URL" }),
  app_version: z.number().gte(0, { message: "App version must be >= 0" }),
  is_maintenance: z.boolean().optional(),
  rewarded_ads_unit_id_android: z
    .string()
    .min(1, { message: "Rewarded ads unit ID for Android is required" }),
  rewarded_ads_unit_id_ios: z
    .string()
    .min(1, { message: "Rewarded ads unit ID for iOS is required" }),
  coin_small: z
    .number()
    .int()
    .gte(0, { message: "Coin small must be >= 0" })
    .optional(),
  coin_medium: z
    .number()
    .int()
    .gte(0, { message: "Coin medium must be >= 0" })
    .optional(),
  coin_large: z
    .number()
    .int()
    .gte(0, { message: "Coin large must be >= 0" })
    .optional(),
  coin_xl: z
    .number()
    .int()
    .gte(0, { message: "Coin XL must be >= 0" })
    .optional(),
  coin_mega: z
    .number()
    .int()
    .gte(0, { message: "Coin mega must be >= 0" })
    .optional(),
  rewarded_ads_coins: z
    .number()
    .int()
    .gte(0, { message: "Rewarded ads coins must be >= 0" })
    .optional(),
  share_with_friends_coins: z
    .number()
    .int()
    .gte(0, { message: "Share with friends coins must be >= 0" })
    .optional(),
  rating_apps_coins: z
    .number()
    .int()
    .gte(0, { message: "Rating apps coins must be >= 0" })
    .optional(),
  day_1_daily_reward: z
    .number()
    .int()
    .gte(0, { message: "Day 1 daily reward must be >= 0" })
    .optional(),
  day_2_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 2 daily rewards must be >= 0" })
    .optional(),
  day_3_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 3 daily rewards must be >= 0" })
    .optional(),
  day_4_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 4 daily rewards must be >= 0" })
    .optional(),
  day_5_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 5 daily rewards must be >= 0" })
    .optional(),
  day_6_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 6 daily rewards must be >= 0" })
    .optional(),
  day_7_daily_rewards: z
    .number()
    .int()
    .gte(0, { message: "Day 7 daily rewards must be >= 0" })
    .optional(),
  referral_code_coins: z
    .number()
    .int()
    .gte(0, { message: "Referral code coins must be >= 0" })
    .optional(),
  is_show_web: z.boolean().optional(),
  reading_duration_1: z
    .number()
    .int()
    .gte(0, { message: "Reading duration 1 must be >= 0" })
    .optional(),
  reading_duration_2: z
    .number()
    .int()
    .gte(0, { message: "Reading duration 2 must be >= 0" })
    .optional(),
  reading_coin_1: z
    .number()
    .int()
    .gte(0, { message: "Reading coin 1 must be >= 0" })
    .optional(),
  reading_coin_2: z
    .number()
    .int()
    .gte(0, { message: "Reading coin 2 must be >= 0" })
    .optional(),
  web_url: z.string().url({ message: "Must be a valid URL" }),
});

export const MissionRequestSchema = z.object({
  mission_name: z
    .string()
    .min(1, { message: "Mission name is required" })
    .max(100, { message: "Mission name must be <= 100 characters" }),
  mission_type: z.enum(["daily", "one_time", "event", "daily_login"], {
    message: "Mission type must be one of: daily, one_time, event, daily_login",
  }),
  coin_reward: z.number().int().gte(0, { message: "Coin reward must be >= 0" }),
  description: z.string().min(1, { message: "Description is required" }),
  duration: z
    .number()
    .int()
    .gte(0, { message: "Duration must be >= 0" })
    .optional()
    .nullable(),
  is_active: z.boolean().optional(),
  end_date: z.string().datetime().optional().nullable(),
});

export const ApplicationMobileConfigResponseSchema = z.object({
  app_url: z.string().url("Must be a valid URL"),
  app_version: z.coerce.number().min(1, "Version must be a positive number"),
  is_maintenance: z.boolean(),
  is_show_web: z.boolean(),
  web_url: z.string().url("Must be a valid URL"),
  coin_small: z.coerce.number().min(0, "Must be a non-negative number"),
  coin_medium: z.coerce.number().min(0, "Must be a non-negative number"),
  coin_large: z.coerce.number().min(0, "Must be a non-negative number"),
  coin_xl: z.coerce.number().min(0, "Must be a non-negative number"),
  coin_mega: z.coerce.number().min(0, "Must be a non-negative number"),
  rewarded_ads_unit_id_android: z.string(),
  rewarded_ads_unit_id_ios: z.string(),
  rewarded_ads_coins: z.coerce.number().min(0, "Must be a non-negative number"),
  share_with_friends_coins: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  rating_apps_coins: z.coerce.number().min(0, "Must be a non-negative number"),
  referral_code_coins: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_1_daily_reward: z.coerce.number().min(0, "Must be a non-negative number"),
  day_2_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_3_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_4_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_5_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_6_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  day_7_daily_rewards: z.coerce
    .number()
    .min(0, "Must be a non-negative number"),
  reading_duration_1: z.coerce.number().min(0, "Must be a non-negative number"),
  reading_coin_1: z.coerce.number().min(0, "Must be a non-negative number"),
  reading_duration_2: z.coerce.number().min(0, "Must be a non-negative number"),
  reading_coin_2: z.coerce.number().min(0, "Must be a non-negative number"),
  updated_at: z.string().datetime(),
});
export const MissionResponseSchema = z.object({
  mission_id: z.number().int(),
  mission_name: z.string(),
  mission_type: z.enum(["daily", "one_time", "event", "daily_login"]),
  coin_reward: z.number().int(),
  description: z.string(),
  duration: z.number().int().nullable(),
  is_active: z.boolean(),
  end_date: z.string().datetime().nullable(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

// Zod Schemas untuk Update Request
export const UpdateGiftConfigRequestSchema = z
  .object({
    coins: z.number().int().gte(0).optional(),
    diamond: z.number().int().gte(0).optional(),
    star: z.number().int().gte(0).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const UpdateMobileAppConfigRequestSchema = z
  .object({
    app_url: z.string().url({ message: "Invalid URL format" }).optional(),
    app_version: z
      .union([
        z.number(),
        z
          .string()
          .regex(/^\d+(\.\d+)?$/)
          .transform(Number),
      ])
      .optional(),
    is_maintenance: z.boolean().optional(),
    rewarded_ads_unit_id_android: z.string().optional(),
    rewarded_ads_unit_id_ios: z.string().optional(),
    coin_small: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    coin_medium: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    coin_large: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    coin_xl: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    coin_mega: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    rewarded_ads_coins: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    share_with_friends_coins: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    rating_apps_coins: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_1_daily_reward: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_2_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_3_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_4_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_5_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_6_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    day_7_daily_rewards: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    referral_code_coins: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    is_show_web: z.boolean().optional(),
    reading_duration_1: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    reading_duration_2: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    reading_coin_1: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    reading_coin_2: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    web_url: z.string().url({ message: "Invalid URL format" }).optional(),
    fill_referral_code_coins: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    forgot_password_url: z
      .string()
      .url({ message: "Invalid URL format" })
      .optional(),
    rewarded_ads: z.boolean().optional(),
    day_7_bonus_reward: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    event_shorts_novel: z.boolean().optional(),
    invites_10_friends: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    invites_20_friends: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    invites_10_friends_coin: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),

    invites_20_friends_coin: z
      .preprocess(
        (val) => (typeof val === "string" ? Number(val) : val),
        z.number().gte(0)
      )
      .optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const UpdatePaymentConsumableConfigRequestSchema = z
  .object({
    coin_small: z.number().int().gte(0).optional(),
    coin_medium: z.number().int().gte(0).optional(),
    coin_large: z.number().int().gte(0).optional(),
    coin_xl: z.number().int().gte(0).optional(),
    coin_mega: z.number().int().gte(0).optional(),
    bonus_coin_small: z.number().int().gte(0).optional(),
    bonus_coin_medium: z.number().int().gte(0).optional(),
    bonus_coin_large: z.number().int().gte(0).optional(),
    bonus_coin_xl: z.number().int().gte(0).optional(),
    bonus_coin_mega: z.number().int().gte(0).optional(),
    percentage_coin_small: z.number().int().gte(0).optional(),
    percentage_coin_medium: z.number().int().gte(0).optional(),
    percentage_coin_large: z.number().int().gte(0).optional(),
    percentage_coin_xl: z.number().int().gte(0).optional(),
    percentage_coin_mega: z.number().int().gte(0).optional(),
    label_en_coin_small: z.string().optional(),
    label_id_coin_small: z.string().optional(),
    label_en_coin_medium: z.string().optional(),
    label_id_coin_medium: z.string().optional(),
    label_en_coin_large: z.string().optional(),
    label_id_coin_large: z.string().optional(),
    label_en_coin_xl: z.string().optional(),
    label_id_coin_xl: z.string().optional(),
    label_en_coin_mega: z.string().optional(),
    label_id_coin_mega: z.string().optional(),
    coin_legend: z.number().int().gte(0).optional(),
    bonus_coin_legend: z.number().int().gte(0).optional(),
    percentage_coin_legend: z.number().int().gte(0).optional(),
    label_en_coin_legend: z.string().optional(),
    label_id_coin_legend: z.string().optional(),
    coin_beginner: z.number().int().gte(0).optional(),
    bonus_coin_beginner: z.number().int().gte(0).optional(),
    percentage_coin_beginner: z.number().int().gte(0).optional(),
    label_en_coin_beginner: z.string().optional(),
    label_id_coin_beginner: z.string().optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const UpdatePaymentEventConfigRequestSchema = z
  .object({
    coin: z.number().int().gte(0).optional(),
    bonus_coin: z.number().int().gte(0).optional(),
    start_time: z.string().datetime().optional(),
    end_time: z.string().datetime().optional(),
    label_en: z.string().optional(),
    label_id: z.string().optional(),
    description_en: z.string().optional(),
    description_id: z.string().optional(),
    percentage_coin: z.number().int().gte(0).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const UpdatePaymentSubscriptionConfigRequestSchema = z
  .object({
    weekly_package: z.number().int().gte(0).optional(),
    check_in_weekly_package: z.number().int().gte(0).optional(),
    total_check_in_weekly_package: z.number().int().gte(0).optional(),
    label_en_weekly_package: z.string().optional(),
    monthly_package: z.number().int().gte(0).optional(),
    check_in_monthly_package: z.number().int().gte(0).optional(),
    total_check_in_monthly_package: z.number().int().gte(0).optional(),
    label_en_monthly_package: z.string().optional(),
    yearly_package: z.number().int().gte(0).optional(),
    check_in_yearly_package: z.number().int().gte(0).optional(),
    total_check_in_yearly_package: z.number().int().gte(0).optional(),
    label_en_yearly_package: z.string().optional(),
    label_id_weekly_package: z.string().optional(),
    label_id_monthly_package: z.string().optional(),
    label_id_yearly_package: z.string().optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const UpdateSupportConfigRequestSchema = z
  .object({
    privacy_policy: z.string().optional(),
    terms_and_condition: z.string().optional(),
    email_support: z
      .string()
      .email({ message: "Invalid email format" })
      .optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
    path: [],
  });

export const FollowSocialMediaConfigSchema = z.object({
  id: z.number(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  facebook_url: z.string().url().nullable(),
  follow_facebook_android: z.boolean().nullable(),
  follow_facebook_ios: z.boolean().nullable(),
  follow_facebook_coins: z.number().nullable(),
  instagram_url: z.string().url().nullable(),
  follow_instagram_android: z.boolean().nullable(),
  follow_instagram_ios: z.boolean().nullable(),
  follow_instagram_coins: z.number().nullable(),
  tiktok_url: z.string().url().nullable(),
  follow_tiktok_android: z.boolean().nullable(),
  follow_tiktok_ios: z.boolean().nullable(),
  follow_tiktok_coins: z.number().nullable(),
  youtube_url: z.string().url().nullable(),
  follow_youtube_android: z.boolean().nullable(),
  follow_youtube_ios: z.boolean().nullable(),
  follow_youtube_coins: z.number().nullable(),
});

export const UpdateFollowSocialMediaConfigRequestSchema =
  FollowSocialMediaConfigSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
  }).partial(); // optional semua field

// --- Typescript Types ---
export type FollowSocialMediaConfigResponse = z.infer<
  typeof FollowSocialMediaConfigSchema
>;
export type UpdateFollowSocialMediaConfigRequest = z.infer<
  typeof UpdateFollowSocialMediaConfigRequestSchema
>;

export const RewardedAdsConfigSchema = z.object({
  id: z.number(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  rewarded_ads_unit_id_android: z.string().nullable(),
  rewarded_ads_unit_id_ios: z.string().nullable(),
  rewarded_ads_android: z.boolean().nullable(),
  rewarded_ads_ios: z.boolean().nullable(),
  rewarded_ads_coins: z.number().nullable(),
  max_rewarded_ads: z.number().nullable(),
  rewarded_ads_unlock_chapter_android: z.boolean().nullable(),
  rewarded_ads_unlock_chapter_ios: z.boolean().nullable(),
  max_rewarded_ads_unlock_chapter: z.number().nullable(),
});

// Untuk update
export const UpdateRewardedAdsConfigRequestSchema =
  RewardedAdsConfigSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
  }).partial();

// --- Typescript Types ---
export type RewardedAdsConfigResponse = z.infer<typeof RewardedAdsConfigSchema>;
export type UpdateRewardedAdsConfigRequest = z.infer<
  typeof UpdateRewardedAdsConfigRequestSchema
>;

export const PaymentCountdownConfigSchema = z.object({
  id: z.number(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  coin: z.number(),
  bonus_coin: z.number(),
  label_en: z.string().nullable(),
  label_id: z.string().nullable(),
  description_en: z.string().nullable(),
  description_id: z.string().nullable(),
  percentage_coin: z.number(),
  duration: z.number(),
  is_enable: z.boolean(),
});

// --- Schema untuk update ---
export const UpdatePaymentCountdownConfigRequestSchema =
  PaymentCountdownConfigSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
  }).partial();

// --- TypeScript Types ---
export type PaymentCountdownConfigResponse = z.infer<
  typeof PaymentCountdownConfigSchema
>;
export type UpdatePaymentCountdownConfigRequest = z.infer<
  typeof UpdatePaymentCountdownConfigRequestSchema
>;
export const PopUpOtherAppConfigResponseSchema = z.object({
  id: z.number().positive(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  other_app_url_ios: z.string().nullable(),
  other_app_url_android: z.string().nullable(),
  other_app_image_ios: z.string().nullable(),
  other_app_image_android: z.string().nullable(),
  other_app_ios: z.boolean().nullable(),
  other_app_android: z.boolean().nullable(),
});

export const UpdatePopUpOtherAppConfigRequestSchema = z.object({
  other_app_url_ios: z.string().nullable(),
  other_app_url_android: z.string().nullable(),
  other_app_image_ios: z.string().nullable(),
  other_app_image_android: z.string().nullable(),
  other_app_ios: z.boolean().nullable(),
  other_app_android: z.boolean().nullable(),
});

export const BannerAdsConfigResponseSchema = z.object({
  id: z.number().positive(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  banner_ads_unit_id_android: z.string().nullable(),
  banner_ads_unit_id_ios: z.string().nullable(),
  banner_ads_android: z.boolean().nullable(),
  banner_ads_ios: z.boolean().nullable(),
});

export const UpdateBannerAdsConfigRequestSchema = z.object({
  banner_ads_unit_id_android: z.string().nullable(),
  banner_ads_unit_id_ios: z.string().nullable(),
  banner_ads_android: z.boolean().nullable(),
  banner_ads_ios: z.boolean().nullable(),
});

export type PopUpOtherAppConfigResponse = z.infer<
  typeof PopUpOtherAppConfigResponseSchema
>;
export type UpdatePopUpOtherAppConfigRequest = z.infer<
  typeof UpdatePopUpOtherAppConfigRequestSchema
>;
export type BannerAdsConfigResponse = z.infer<
  typeof BannerAdsConfigResponseSchema
>;
export type UpdateBannerAdsConfigRequest = z.infer<
  typeof UpdateBannerAdsConfigRequestSchema
>;
