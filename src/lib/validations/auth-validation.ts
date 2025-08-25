import { z } from "zod";

const SignupRequestSchema = z.object({
  display_name: z.string().min(2).max(255),
  email: z.string().email(),
  password: z.string().min(8),
});

const RequestOTPRequestSchema = z.object({
  email: z.string().email(),
  otp_type: z.enum(["email_verification", "forgot_password"]),
});

const VerifyOTPRequestSchema = z.object({
  email: z.string().email(),
  otp_code: z.string().min(6).max(6),
  otp_type: z.enum(["email_verification", "forgot_password", "change_email"]),
});

const ResetPasswordRequestSchema = z.object({
  email: z.string().email(),
  otp_code: z.string().length(6),
  new_password: z.string().min(8),
});

const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const RefreshTokenRequestSchema = z.object({
  refresh_token: z.string(),
});

const DeleteAccountVerifyRequestSchema = z.object({
  otp_code: z.string().length(6),
});
const DeviceIdSchema = z.string().nonempty("Device ID is required");

export {
  SignupRequestSchema,
  RequestOTPRequestSchema,
  VerifyOTPRequestSchema,
  ResetPasswordRequestSchema,
  LoginRequestSchema,
  RefreshTokenRequestSchema,
  DeleteAccountVerifyRequestSchema,
  DeviceIdSchema,
};
