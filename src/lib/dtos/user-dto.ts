import { z } from "zod";
import {
  GetUsersByIDsRequestSchema,
  GetUsersRequestSchema,
  PortfolioResponseSchema,
  RevenueVisibilitySchema,
  StatisticsRequestSchema,
  TeamInfoSchema,
  TotalStatisticsResponseSchema,
  TrendsResponseSchema,
  UpdateUserRequestSchema,
  UpdateUserRoleRequestSchema,
  UpdateUserRoleResponseSchema,
  UserDynamicResponseSchema,
  UserQuerysFilterSchema,
  UserSettingsRequestSchema,
  UserSettingsResponseSchema,
} from "../validations/user-validation";
type OTPType = "SMS" | "Email" | "AuthenticatorApp"; // Contoh tipe untuk OTPType

export interface UserSecurity {
  source_user_id: number; // int64
  password_hash: string; // text
  otp_code?: string; // text, optional
  otp_type?: OTPType; // optional
  otp_expiry?: Date; // timestamptz, optional
  otp_verified: boolean; // not null, default: false
  otp_request_count: number; // int32
  otp_last_request?: Date; // timestamptz, optional
  last_email_changeAt?: Date; // timestamptz, optional
  pending_email?: string; // text, optional
  update_password_at?: Date; // timestamptz, optional
}
export type UserQueryFilter = z.infer<typeof UserQuerysFilterSchema>;
export type GetUsersRequest = z.infer<typeof GetUsersRequestSchema>;
export type GetUsersByIDsRequest = z.infer<typeof GetUsersByIDsRequestSchema>;
export type UpdateUserRoleRequest = z.infer<typeof UpdateUserRoleRequestSchema>;
export type UserDynamicResponse = z.infer<typeof UserDynamicResponseSchema>;
export type UpdateUserRoleResponse = z.infer<
  typeof UpdateUserRoleResponseSchema
>;
export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>;
export type StatisticsRequest = z.infer<typeof StatisticsRequestSchema>;

export type TotalStatisticsResponse = z.infer<
  typeof TotalStatisticsResponseSchema
>;
export type TrendsResponse = z.infer<typeof TrendsResponseSchema>;
export type TeamInfo = z.infer<typeof TeamInfoSchema>;
export type PortfolioResponse = z.infer<typeof PortfolioResponseSchema>;
export type RevenueVisibility = z.infer<typeof RevenueVisibilitySchema>;

export type UserSettingsRequest = z.infer<typeof UserSettingsRequestSchema>;
export type UserSettingsResponse = z.infer<typeof UserSettingsResponseSchema>;
