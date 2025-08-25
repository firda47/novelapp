import { APIResponse } from "@/src/types/api";
import { AuthRepository } from "../interface/auth-interface";
import {
  signup as signUpRest,
  requestOTP as forgotPasswordRest,
} from "../services/server/auth-service";
import { cookies as ck } from "next/headers";
import {
  signUpSupabaseServerAction,
  forgotPassword as forgotPasswordSupabaseServerAction,
} from "../services/server/auth-supabase-server-service";
import { SupabaseNovelRepository } from "./novel-repository";
import { CookiesInstance } from "@/src/types";
import { MODE } from "../config/config";
export class RestAuthRepository implements AuthRepository {
  async forgotPassword(
    cookies: CookiesInstance,
    request: RequestOTPRequest
  ): Promise<APIResponse<OTPResponse | null>> {
    return forgotPasswordRest(request);
  }
  async signUp(
    cookies: ReturnType<typeof ck>,
    data: SignupRequest
  ): Promise<APIResponse<SignupResponse | null>> {
    return await signUpRest(data);
  }
}

export class SupabaseAuthRepository implements AuthRepository {
  async signUp(
    cookies: ReturnType<typeof ck>,
    data: SignupRequest
  ): Promise<APIResponse<SignupResponse | null>> {
    return await signUpSupabaseServerAction(cookies, data);
  }

  async forgotPassword(
    cookies: CookiesInstance,
    request: RequestOTPRequest
  ): Promise<APIResponse<OTPResponse | null>> {
    return await forgotPasswordSupabaseServerAction(cookies, request);
  }
}

export function newAuthRepository(): AuthRepository {
  if (MODE === "supabase") return new SupabaseAuthRepository();

  return new RestAuthRepository();
}
