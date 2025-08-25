"use server";
import { APIResponse } from "@/src/types/api";
import {
  SignupRequestSchema,
  DeleteAccountVerifyRequestSchema,
  LoginRequestSchema,
  RefreshTokenRequestSchema,
  RequestOTPRequestSchema,
  ResetPasswordRequestSchema,
  VerifyOTPRequestSchema,
  DeviceIdSchema,
} from "../../validations/auth-validation";
import { getSession } from "next-auth/react";
import { ZodError } from "zod";
import { apiFetch } from "@/src/lib/services/server/config-service";

// Signup
export async function signup(
  data: SignupRequest
): Promise<APIResponse<SignupResponse | null>> {
  try {
    const validatedData = SignupRequestSchema.parse(data);
    return apiFetch<SignupResponse>(
      "/auth/signup",
      "POST",
      undefined,
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }

    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}
export async function logout(
  deviceId: string,
  token: string,
  user_Id?: string
): Promise<APIResponse<LogoutResponse | null>> {
  try {
    const validatedDeviceId = DeviceIdSchema.parse(deviceId);

    return apiFetch<LogoutResponse>(
      "/auth/logout",
      "POST",
      {
        "X-Device-ID": validatedDeviceId,
        Authorization: `Bearer ${token}`,
      },
      {
        user_id: typeof user_Id === "string" ? Number(user_Id) : user_Id,
      }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }

    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}
// Request OTP
export async function requestOTP(
  data: RequestOTPRequest
): Promise<APIResponse<OTPResponse | null>> {
  try {
    const validatedData = RequestOTPRequestSchema.parse(data);
    return apiFetch<OTPResponse>(
      "/auth/request-otp",
      "POST",
      undefined,
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }

    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Verify OTP
export async function verifyOTP(
  data: VerifyOTPRequest
): Promise<APIResponse<OTPResponse | null>> {
  try {
    const validatedData = VerifyOTPRequestSchema.parse(data);

    const result = await apiFetch<OTPResponse>(
      "/auth/verify-otp",
      "POST",
      undefined,
      validatedData
    );

    return result;
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Reset Password
export async function resetPassword(
  data: ResetPasswordRequest
): Promise<APIResponse<ResetPasswordResponse | null>> {
  try {
    const validatedData = ResetPasswordRequestSchema.parse(data);
    return apiFetch<ResetPasswordResponse>(
      "/auth/reset-password",
      "POST",
      undefined,
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Login
export async function login(
  data: LoginRequest,
  deviceId: string,
  platform: "web" | "mobile" = "web"
): Promise<APIResponse<LoginResponse | null>> {
  try {
    // console.log("MASUK EKDALAM SERVICE", data, "DEVICE ID", deviceId);
    const validatedData = LoginRequestSchema.parse(data);
    return apiFetch<LoginResponse>(
      "/auth/login",
      "POST",
      {
        "X-Device-ID": deviceId,
        "X-Platform": platform,
      },
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Anonymous Login
export async function anonymousLogin(
  deviceId: string,
  platform: "web" | "mobile" = "web"
): Promise<APIResponse<LoginResponse | null>> {
  return apiFetch<LoginResponse>("/auth/anonymous-login", "POST", undefined, {
    "X-Device-ID": deviceId,
    "X-Platform": platform,
  });
}

// Refresh Token

// Request Delete Account
export async function requestDeleteAccount(
  token: string
): Promise<APIResponse<null>> {
  try {
    return apiFetch<null>("/auth/private/delete-account/request", "POST", {
      Authorization: `Bearer ${token}`,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Verify Delete Account
export async function verifyDeleteAccount(
  data: DeleteAccountVerifyRequest,
  token: string
): Promise<APIResponse<string | null>> {
  try {
    const validatedData = DeleteAccountVerifyRequestSchema.parse(data);
    return apiFetch<string>(
      "/auth/private/delete-account/verify",
      "POST",
      {
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}

// Delete Account
export async function deleteAccount(token: string): Promise<APIResponse<null>> {
  return apiFetch<null>(
    "/auth/private/delete-account",
    "DELETE",
    {
      Authorization: `Bearer ${token}`,
    },
    undefined
  );
}
export async function refreshToken(
  data: RefreshTokenRequest
): Promise<APIResponse<LoginResponse | null>> {
  try {
    console.log(
      "REFRESH TOKEN DIJALANKANNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN"
    );
    console.log("DEVICEEEEEEEEE IDDD", data.device_id);
    const validatedData = RefreshTokenRequestSchema.parse(data);
    return apiFetch<LoginResponse>(
      "/auth/refresh-token",
      "POST",
      {
        "X-Platform": "web",
        "X-Device-ID": data.device_id,
      },
      validatedData
    );
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("Zod validation error:", error.flatten());
      return {
        status: "error",
        status_code: 400,
        message: "Validation failed",
        payload: {
          data: null,
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
      };
    }
    return {
      status: "error",
      status_code: 500,
      message: "Unexpected server error",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
}
export async function refreshAccessToken() {
  const session = await getSession();
  if (!session?.refreshToken || !session?.deviceID) {
    throw new Error(
      !session?.refreshToken
        ? "No refresh token available"
        : "No device ID available"
    );
  }

  try {
    const response = await refreshToken({
      refresh_token: session.refreshToken,
      device_id: session.deviceID,
    });

    if (response.status === "success") {
      const { access_token, refresh_token } = response.payload.data!;

      return { accessToken: access_token, refreshToken: refresh_token };
    }

    throw new Error("Failed to refresh token");
  } catch (error) {
    console.error("Refresh token error:", error);
    throw error;
  }
}
