interface SignupRequest {
  display_name: string;
  email: string;
  password: string;
}

interface SignupResponse {
  user_id: number;
  email: string;
  display_name: string;
  message: string;
}

interface RequestOTPRequest {
  email: string;
  otp_type: "email_verification" | "forgot_password" | "change_email";
}

interface OTPResponse {
  message: string;
}

interface VerifyOTPRequest {
  email: string;
  otp_code: string;
  otp_type: "email_verification" | "forgot_password" | "change_email";
}

interface ResetPasswordRequest {
  email: string;
  otp_code: string;
  new_password: string;
}

interface ResetPasswordResponse {
  message: string;
}

interface LoginRequest {
  email: string;
  password: string;
}
interface LogoutResponse {
  message: string;
}
interface UserDynamicResponse {
  user_id?: number;
  display_name?: string;
  email?: string;
  created_at?: string;
  photo_url?: string;
  role?: "admin" | "user" | "official" | "creator";
  coins?: number;
  fcm_token?: string;
  account_status?: string;
  updated_at?: string;
  is_anonymous?: boolean;
  bookmark_count?: number;
  last_viewed?: number;
}

interface LoginResponse {
  user: UserDynamicResponse;
  access_token: string;
  refresh_token: string;
}

interface RefreshTokenRequest {
  refresh_token: string;
  device_id: string;
}

interface DeleteAccountVerifyRequest {
  otp_code: string;
}
