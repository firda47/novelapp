"use server";
import { APIResponse } from "@/src/types/api";
import {
  GetUsersByIDsRequestSchema,
  GetUsersRequestSchema,
  NovelStatisticsResponse,
  StatisticsRequestSchema,
  UpdateUserRequestSchema,
  UpdateUserRoleRequestSchema,
  UserSettingsRequestSchema,
} from "../../validations/user-validation";
import {
  GetUsersByIDsRequest,
  GetUsersRequest,
  PortfolioResponse,
  StatisticsRequest,
  TotalStatisticsResponse,
  TrendsResponse,
  UpdateUserRequest,
  UpdateUserRoleRequest,
  UpdateUserRoleResponse,
  UserSettingsRequest,
  UserSettingsResponse,
} from "../../dtos/user-dto";
import { apiFetch, handleZodError } from "./config-service";
import { revalidateTag } from "next/cache";

export async function getUsers(
  data: GetUsersRequest,
  token: string
): Promise<APIResponse<UserDynamicResponse[] | null>> {
  try {
    const validatedData = GetUsersRequestSchema.parse(data);
    return await apiFetch<UserDynamicResponse[]>(
      `/user`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<UserDynamicResponse[]>(error);
  }
}

export async function getUsersByIds(
  data: GetUsersByIDsRequest,
  token: string
): Promise<APIResponse<UserDynamicResponse[] | null>> {
  try {
    const validatedData = GetUsersByIDsRequestSchema.parse(data);
    return await apiFetch<UserDynamicResponse[]>(
      `/user/by-ids`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<UserDynamicResponse[]>(error);
  }
}

export async function updateUserRoles(
  data: UpdateUserRoleRequest,
  token: string
): Promise<APIResponse<UpdateUserRoleResponse | null>> {
  try {
    const validatedData = UpdateUserRoleRequestSchema.parse(data);
    return await apiFetch<UpdateUserRoleResponse>(
      `/user/roles`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<UpdateUserRoleResponse>(error);
  }
}
export async function updateUser(
  data: UpdateUserRequest,
  token: string,
  deviceId: string
): Promise<APIResponse<UserDynamicResponse | null>> {
  try {
    const validatedData = UpdateUserRequestSchema.parse(data);
    const resp = await apiFetch<UserDynamicResponse>(
      `/user/`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "X-Device-ID": deviceId,
      },
      validatedData
    );

    if (resp.status_code === 200) {
      revalidateTag("user-profile");
    }
    return resp;
  } catch (error) {
    return handleZodError<UserDynamicResponse>(error);
  }
}
export async function getUserProfile(
  token: string
): Promise<APIResponse<UserDynamicResponse | null>> {
  try {
    return await apiFetch<UserDynamicResponse>(
      `/user/profile`,
      "GET",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "default",
      ["user-profile"]
    );
  } catch (error) {
    return handleZodError<null>(error);
  }
}
export async function updateUserSettings(
  data: UserSettingsRequest,
  token: string
): Promise<APIResponse<UserSettingsResponse | null>> {
  try {
    const validatedData = UserSettingsRequestSchema.parse(data);
    const resp = await apiFetch<UserSettingsResponse>(
      `/user/settings`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "default"
    );
    if (resp.status_code === 200) revalidateTag("user-settings");

    return resp;
  } catch (error) {
    return handleZodError<UserSettingsResponse>(error);
  }
}

export async function createUserSettings(
  data: UserSettingsRequest,
  token: string
): Promise<APIResponse<UserSettingsResponse | null>> {
  try {
    const validatedData = UserSettingsRequestSchema.parse(data);
    return await apiFetch<UserSettingsResponse>(
      `/user/settings`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<UserSettingsResponse>(error);
  }
}

/* 
FOR STATISTIC AND SETTINGS CONTROLLER

*/
export async function getPortfolio(
  userId: number,
  token: string
): Promise<APIResponse<PortfolioResponse | null>> {
  try {
    return await apiFetch<PortfolioResponse>(`/portfolio/${userId}`, "GET", {
      Authorization: `Bearer ${token}`,
    });
  } catch (error) {
    return handleZodError<PortfolioResponse>(error);
  }
}
export async function getTotalStatistics(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<TotalStatisticsResponse | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<TotalStatisticsResponse>(
      `/user/statistics/total`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<TotalStatisticsResponse>(error);
  }
}

export async function getNovelStatistics(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<NovelStatisticsResponse[] | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<NovelStatisticsResponse[]>(
      `/user/statistics/novel`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<NovelStatisticsResponse[]>(error);
  }
}

export async function getTrends(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<TrendsResponse[] | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<TrendsResponse[]>(
      `/user/statistics/trends`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<TrendsResponse[]>(error);
  }
}

export async function getTopTotalStatistics(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<TotalStatisticsResponse | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<TotalStatisticsResponse>(
      `/user/statistics/top-total`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<TotalStatisticsResponse>(error);
  }
}

export async function getTopNovelStatistics(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<NovelStatisticsResponse[] | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<NovelStatisticsResponse[]>(
      `/user/statistics/top-novel`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<NovelStatisticsResponse[]>(error);
  }
}

export async function getTotalTrends(
  data: StatisticsRequest,
  token: string
): Promise<APIResponse<TrendsResponse[] | null>> {
  try {
    const validatedData = StatisticsRequestSchema.parse(data);
    return await apiFetch<TrendsResponse[]>(
      `/user/statistics/total-trends`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<TrendsResponse[]>(error);
  }
}

export async function getUserSettings(
  token: string
): Promise<APIResponse<UserSettingsResponse | null>> {
  try {
    return await apiFetch<UserSettingsResponse>(
      `/user/settings`,
      "GET",
      {
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "default",
      ["user-settings"]
    );
  } catch (error) {
    return handleZodError<UserSettingsResponse>(error);
  }
}
