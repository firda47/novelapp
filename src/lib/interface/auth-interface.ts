import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { cookies as ck } from "next/headers";

export interface AuthRepository {
  signUp(
    cookies: ReturnType<typeof ck>,
    data: SignupRequest
  ): Promise<APIResponse<SignupResponse | null>>;

  forgotPassword(
    cookies: CookiesInstance,
    request: RequestOTPRequest
  ): Promise<APIResponse<OTPResponse | null>>;
}
