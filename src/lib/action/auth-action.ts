"use server";

import { cookies } from "next/headers";
import { newAuthRepository } from "../repository/auth-repository";
import { MarkNotificationReadRequest } from "../dtos/notification-dto";

export async function signUpServerAction(data: SignupRequest) {
  const repo = newAuthRepository();

  return repo.signUp(cookies(), data);
}

export async function forgotPasswordAction(request: RequestOTPRequest) {
  const repo = newAuthRepository();

  return repo.forgotPassword(cookies(), request);
}
