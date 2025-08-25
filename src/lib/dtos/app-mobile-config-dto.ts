import { z } from "zod";
import {
  ApplicationMobileConfigRequestSchema,
  ApplicationMobileConfigResponseSchema,
  MissionRequestSchema,
  MissionResponseSchema,
} from "../validations/app-mobile-config-validation";
export interface CreateMainGenreRequest {
  name: string;
  gender: "male" | "female" | "neutral";
  country_code: string;
}

export interface UpdateMainGenreRequest {
  name?: string;
  gender?: "male" | "female" | "neutral";
  country_code?: string;
}

export type ApplicationMobileConfigRequest = z.infer<
  typeof ApplicationMobileConfigRequestSchema
>;
export type ApplicationMobileConfigResponse = z.infer<
  typeof ApplicationMobileConfigResponseSchema
>;
export type MissionRequest = z.infer<typeof MissionRequestSchema>;
export type MissionResponse = z.infer<typeof MissionResponseSchema>;

// Interfaces untuk Request
export interface UpdateGiftConfigRequest {
  coins?: number;
  diamond?: number;
  star?: number;
}
export type ApplicationMobileConfig = UpdateMobileAppConfigRequest & {
  updated_at: string;
};
export interface UpdateMobileAppConfigRequest {
  app_url?: string;
  app_version?: number;
  is_maintenance?: boolean;
  rewarded_ads_unit_id_android?: string;
  rewarded_ads_unit_id_ios?: string;
  coin_small?: number;
  coin_medium?: number;
  coin_large?: number;
  coin_xl?: number;
  coin_mega?: number;
  rewarded_ads_coins?: number;
  share_with_friends_coins?: number;
  rating_apps_coins?: number;
  day_1_daily_reward?: number;
  day_2_daily_rewards?: number;
  day_3_daily_rewards?: number;
  day_4_daily_rewards?: number;
  day_5_daily_rewards?: number;
  day_6_daily_rewards?: number;
  day_7_daily_rewards?: number;
  referral_code_coins?: number;
  is_show_web?: boolean;
  reading_duration_1?: number;
  reading_duration_2?: number;
  reading_coin_1?: number;
  reading_coin_2?: number;
  web_url?: string;
  fill_referral_code_coins?: number;
  forgot_password_url?: string;
  rewarded_ads?: boolean;
  day_7_bonus_reward?: number;
  event_shorts_novel?: boolean;
  invites_10_friends?: number;
  invites_20_friends?: number;
  invites_10_friends_coin?: number;
  invites_20_friends_coin?: number;
  updated_at?: string;
}

export interface UpdatePaymentConsumableConfigRequest {
  coin_small?: number;
  coin_medium?: number;
  coin_large?: number;
  coin_xl?: number;
  coin_mega?: number;
  bonus_coin_small?: number;
  bonus_coin_medium?: number;
  bonus_coin_large?: number;
  bonus_coin_xl?: number;
  bonus_coin_mega?: number;
  percentage_coin_small?: number;
  percentage_coin_medium?: number;
  percentage_coin_large?: number;
  percentage_coin_xl?: number;
  percentage_coin_mega?: number;
  label_en_coin_small?: string;
  label_id_coin_small?: string;
  label_en_coin_medium?: string;
  label_id_coin_medium?: string;
  label_en_coin_large?: string;
  label_id_coin_large?: string;
  label_en_coin_xl?: string;
  label_id_coin_xl?: string;
  label_en_coin_mega?: string;
  label_id_coin_mega?: string;
  coin_legend?: number;
  bonus_coin_legend?: number;
  percentage_coin_legend?: number;
  label_en_coin_legend?: string;
  label_id_coin_legend?: string;
  coin_beginner?: number;
  bonus_coin_beginner?: number;
  percentage_coin_beginner?: number;
  label_en_coin_beginner?: string;
  label_id_coin_beginner?: string;
}

export interface UpdatePaymentEventConfigRequest {
  coin?: number;
  bonus_coin?: number;
  start_time?: string;
  end_time?: string;
  label_en?: string;
  label_id?: string;
  description_en?: string;
  description_id?: string;
  percentage_coin?: number;
}

export interface UpdatePaymentSubscriptionConfigRequest {
  weekly_package?: number;
  check_in_weekly_package?: number;
  total_check_in_weekly_package?: number;
  label_en_weekly_package?: string;
  monthly_package?: number;
  check_in_monthly_package?: number;
  total_check_in_monthly_package?: number;
  label_en_monthly_package?: string;
  yearly_package?: number;
  check_in_yearly_package?: number;
  total_check_in_yearly_package?: number;
  label_en_yearly_package?: string;
  label_id_weekly_package?: string;
  label_id_monthly_package?: string;
  label_id_yearly_package?: string;
}

export interface UpdateSupportConfigRequest {
  privacy_policy?: string;
  terms_and_condition?: string;
  email_support?: string;
}

// Interfaces untuk Response
export interface GiftConfigResponse {
  id: number;
  created_at: string;
  updated_at: string;
  coins: number;
  diamond: number;
  star: number;
}

export interface MobileAppConfigResponse {
  id: number;
  app_url: string;
  app_version: number;
  is_maintenance: boolean;
  rewarded_ads_unit_id_android: string;
  rewarded_ads_unit_id_ios: string;
  coin_small: number;
  coin_medium: number;
  coin_large: number;
  coin_xl: number;
  coin_mega: number;
  rewarded_ads_coins: number;
  share_with_friends_coins: number;
  rating_apps_coins: number;
  day_1_daily_reward: number;
  day_2_daily_rewards: number;
  day_3_daily_rewards: number;
  day_4_daily_rewards: number;
  day_5_daily_rewards: number;
  day_6_daily_rewards: number;
  day_7_daily_rewards: number;
  referral_code_coins: number;
  is_show_web: boolean;
  reading_duration_1: number;
  reading_duration_2: number;
  reading_coin_1: number;
  reading_coin_2: number;
  web_url: string;
  fill_referral_code_coins: number;
  forgot_password_url: string;
  rewarded_ads: boolean;
  day_7_bonus_reward: number;
  event_shorts_novel: boolean;
  invites_10_friends: number;
  invites_20_friends: number;
  invites_10_friends_coin: number;
  invites_20_friends_coin: number;
  updated_at: string;
}

export interface PaymentConsumableConfigResponse {
  id: number;
  created_at: string;
  updated_at: string;
  coin_small: number;
  coin_medium: number;
  coin_large: number;
  coin_xl: number;
  coin_mega: number;
  bonus_coin_small: number;
  bonus_coin_medium: number;
  bonus_coin_large: number;
  bonus_coin_xl: number;
  bonus_coin_mega: number;
  percentage_coin_small: number;
  percentage_coin_medium: number;
  percentage_coin_large: number;
  percentage_coin_xl: number;
  percentage_coin_mega: number;
  label_en_coin_small: string;
  label_id_coin_small: string;
  label_en_coin_medium: string;
  label_id_coin_medium: string;
  label_en_coin_large: string;
  label_id_coin_large: string;
  label_en_coin_xl: string;
  label_id_coin_xl: string;
  label_en_coin_mega: string;
  label_id_coin_mega: string;
  coin_legend: number;
  bonus_coin_legend: number;
  percentage_coin_legend: number;
  label_en_coin_legend: string;
  label_id_coin_legend: string;
  coin_beginner: number;
  bonus_coin_beginner: number;
  percentage_coin_beginner: number;
  label_en_coin_beginner: string;
  label_id_coin_beginner: string;
}

export interface PaymentEventConfigResponse {
  id: number;
  created_at: string;
  updated_at: string;
  coin: number;
  bonus_coin: number;
  start_time: string;
  end_time: string;
  label_en: string;
  label_id: string;
  description_en: string;
  description_id: string;
  percentage_coin: number;
}
export interface SupportConfigResponse {
  id: number;
  created_at: string;
  updated_at: string;
  privacy_policy: string;
  terms_and_condition: string;
  email_support: string;
}

export interface PaymentSubscriptionConfigResponse {
  id: number;
  created_at: string;
  updated_at: string;
  weekly_package: number;
  check_in_weekly_package: number;
  total_check_in_weekly_package: number;
  label_en_weekly_package: string;
  monthly_package: number;
  check_in_monthly_package: number;
  total_check_in_monthly_package: number;
  label_en_monthly_package: string;
  yearly_package: number;
  check_in_yearly_package: number;
  total_check_in_yearly_package: number;
  label_en_yearly_package: string;
  label_id_weekly_package: string;
  label_id_monthly_package: string;
  label_id_yearly_package: string;
}

// Session dan Cookies
