"use server";

import { APIResponse, mapSupabaseError } from "@/src/types/api";
import {
  createClientWitoutCookies,
  createClient as server,
} from "../../config/supabase/server";
import { SignupRequestSchema } from "../../validations/auth-validation";
import bcrypt from "bcrypt";
import { cookies as ck } from "next/headers";
import { CookiesInstance } from "@/src/types";
export async function findUserProfileByIDSupabase(email: string) {
  const supabase = server();

  const resp = (await supabase)
    .from("user_profiles")
    .select("*")
    .eq("email", email)
    .single();
  const { data, error } = await resp;
  if (error) {
    return { data: null, error };
  }
  return {
    data: data as UserDynamicResponse,
  };
}

export async function signUpSupabaseServerAction(
  cookies: ReturnType<typeof ck>,
  request: SignupRequest
): Promise<APIResponse<SignupResponse | null>> {
  const supabase = createClientWitoutCookies(cookies);

  // Validasi input
  const validatedData = SignupRequestSchema.parse(request);

  // Daftarkan pengguna di Supabase Auth
  const resp = (await supabase).auth.signUp({
    email: validatedData.email,
    password: validatedData.password,
  });

  const { data: authData, error: authError } = await resp;
  if (authError || !authData.user) {
    // console.log("🚀 ~ authError:", authError);
    return {
      message:
        "SUPABASE Something went wrong while created Users with Supabase Server Action",
      status: "error",
      status_code: 500,
      payload: {
        data: null,
        errors: [
          {
            message:
              authError?.message ?? "an error occured from supabase action",
            field: JSON.stringify(authError) ?? "unexpected error",
          },
        ],
      },
    };
  }

  const user = authData.user;

  // Insert ke user_profiles
  const resp2 = (await supabase)
    .from("user_profiles")
    .insert({
      email: validatedData.email,
      display_name: validatedData.display_name,
      created_at: new Date().toISOString(),
      role: "creator",
    })
    .select()
    .single();

  const { data: profileData, error: profileError } = await resp2;
  if (profileError) {
    // console.log("🚀 ~ profileError:", profileError);
    return {
      message:
        "SUPABASE Something went wrong while created User Profiles with Supabase Server Action",
      status: "error",
      status_code: 500,
      payload: {
        data: null,
        errors: [
          {
            message:
              profileError?.message ?? "an error occured from supabase action",
            field: JSON.stringify(profileError) ?? "unexpected error",
          },
        ],
      },
    };
  }

  const userId = profileData.user_id;
  const hashedPassword = await bcrypt.hash(validatedData.password, 10);

  // Insert ke user_securitys
  const resp3 = (await supabase)
    .from("user_securitys")
    .insert({
      source_user_id: userId,
      password_hash: hashedPassword,
    })
    .select()
    .single();

  const { data: securityData, error: securityError } = await resp3;

  if (securityError) {
    return {
      message:
        "SUPABASE Something went wrong while created User Secrutiys with Supabase Server Action",
      status: "error",
      status_code: 500,
      payload: {
        data: null,
        errors: [
          {
            message:
              securityError?.message ?? "an error occured from supabase action",
            field: JSON.stringify(securityError) ?? "unexpected error",
          },
        ],
      },
    };
  }

  return {
    message: "SUPABASE User Created Succesfully",
    status: "success",
    status_code: 201,
    payload: {
      data: {
        ...validatedData,
        user_id: userId,
        message: "User Created SuccesFully",
      },
      errors: [],
    },
  };
}

export async function forgotPassword(
  cookies: CookiesInstance,
  request: RequestOTPRequest
): Promise<APIResponse<null>> {
  const supabase = createClientWitoutCookies(cookies);

  const { data, error } = await (
    await supabase
  ).auth.resetPasswordForEmail(request.email, {
    redirectTo: "http://localhost:3000/signin",
  });
  // console.log("🚀 ~ error:", error);
  // console.log("🚀 ~ data:", data);

  if (error) {
    return mapSupabaseError(error, "an error occured from supabase action");
  }

  return {
    message: "supabase action success",
    status: "success",
    status_code: 200,
    payload: {
      data: null,
      errors: [],
    },
  };
}
