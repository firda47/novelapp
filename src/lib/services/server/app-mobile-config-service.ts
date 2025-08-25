"use server";
import { APIResponse } from "@/src/types/api";
import {
  ApplicationMobileConfigRequest,
  ApplicationMobileConfigResponse,
  MissionRequest,
  MissionResponse,
} from "../../dtos/app-mobile-config-dto";
import {
  ApplicationMobileConfigRequestSchema,
  MissionRequestSchema,
} from "../../validations/app-mobile-config-validation";
import { revalidateTag } from "next/cache";
import { apiFetch, handleZodError } from "./config-service";

export async function getAppConfig(
  token: string
): Promise<APIResponse<ApplicationMobileConfigResponse | null>> {
  try {
    return await apiFetch<ApplicationMobileConfigResponse>(
      `/app-config/`,
      "GET",
      {
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "default",
      ["app-config"]
    );
  } catch (error) {
    return handleZodError<ApplicationMobileConfigResponse>(error);
  }
}

export async function updateAppConfig(
  data: ApplicationMobileConfigRequest,
  token: string
): Promise<APIResponse<ApplicationMobileConfigResponse | null>> {
  try {
    const validatedData = ApplicationMobileConfigRequestSchema.parse(data);
    const resp = await apiFetch<ApplicationMobileConfigResponse>(
      `/app-config/`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
    if (resp.status_code === 201) {
      revalidateTag("app-config");
    }
    return resp;
  } catch (error) {
    return handleZodError<ApplicationMobileConfigResponse>(error);
  }
}

export async function getActiveMissions(
  token: string
): Promise<APIResponse<MissionResponse[] | null>> {
  try {
    return await apiFetch<MissionResponse[]>(
      `/missions/`,
      "GET",
      {
        Authorization: `Bearer ${token}`,
      },

      undefined,
      undefined,
      "default",
      ["active-missions"]
    );
  } catch (error) {
    return handleZodError<MissionResponse[]>(error);
  }
}

export async function createMission(
  data: MissionRequest,
  token: string
): Promise<APIResponse<MissionResponse | null>> {
  try {
    const validatedData = MissionRequestSchema.parse(data);
    const resp = await apiFetch<MissionResponse>(
      `/missions/`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );

    if (resp.status_code === 201) {
      revalidateTag("active-missions");
    }
    return resp;
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
      status_code: 401,
    } as APIResponse<null>;
    // return handleZodError<MissionResponse>(error);
  }
}

export async function updateMission(
  missionId: number,
  data: MissionRequest,
  token: string
): Promise<APIResponse<MissionResponse | null>> {
  try {
    const validatedData = MissionRequestSchema.parse(data);
    const resp = await apiFetch<MissionResponse>(
      `/missions/${missionId}`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined
    );
    if (resp.status_code === 201) {
      revalidateTag("active-missions");
    }
    return resp;
  } catch (error) {
    return handleZodError<MissionResponse>(error);
  }
}

export async function deleteMission(
  missionId: number,
  token: string
): Promise<APIResponse<null>> {
  try {
    const resp = await apiFetch<null>(`/missions/${missionId}`, "DELETE", {
      Authorization: `Bearer ${token}`,
    });
    if (resp.status_code === 201) {
      revalidateTag("active-missions");
    }
    return resp;
  } catch (error) {
    return handleZodError<null>(error);
  }
}
