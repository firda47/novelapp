import { z } from "zod";
import {
  DeleteNotificationRequest,
  GetNotificationsRequest,
  MarkNotificationReadRequest,
  NotificationResponse,
  UnreadCountResponse,
} from "../../dtos/notification-dto";
import {
  DeleteNotificationRequestSchema,
  GetNotificationsRequestSchema,
  MarkNotificationReadRequestSchema,
} from "../../validations/notification-validation";
import { apiFetch } from "./config-service";
import { APIResponse } from "@/src/types/api";

// Notification Service Functions
export const getNotifications = async (
  request: GetNotificationsRequest,
  accessToken: string
): Promise<APIResponse<NotificationResponse[] | null>> => {
  try {
    // Validasi request
    const validatedRequest = GetNotificationsRequestSchema.parse(request);

    return await apiFetch<NotificationResponse[]>(
      "/notifications/list",
      "POST",
      {
        Authorization: `Bearer ${accessToken}`,
      },
      validatedRequest
    );
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return {
      status: "error",
      status_code: 500,
      message:
        error instanceof z.ZodError
          ? "Invalid response data"
          : "Failed to fetch notifications",
      payload: {
        data: null,
        errors:
          error instanceof z.ZodError
            ? error.errors.map((e) => ({
                field: e.path.join("."),
                message: e.message,
              }))
            : [],
      },
    };
  }
};

export const markNotificationsRead = async (
  request: MarkNotificationReadRequest,
  accessToken: string
): Promise<APIResponse<null>> => {
  try {
    // Validasi request
    const validatedRequest = MarkNotificationReadRequestSchema.parse(request);

    const response = await apiFetch<null>(
      "/notifications/read",
      "PATCH",
      {
        Authorization: `Bearer ${accessToken}`,
      },
      validatedRequest
    );

    return response;
  } catch (error) {
    console.error("Error marking notifications read:", error);
    return {
      status: "error",
      status_code: 500,
      message:
        error instanceof z.ZodError
          ? "Invalid request data"
          : "Failed to mark notifications read",
      payload: {
        data: null,
        errors:
          error instanceof z.ZodError
            ? error.errors.map((e) => ({
                field: e.path.join("."),
                message: e.message,
              }))
            : [],
      },
    };
  }
};

export const markAllNotificationsRead = async (
  accessToken: string
): Promise<APIResponse<null>> => {
  try {
    const response = await apiFetch<null>("/notifications/read-all", "PATCH", {
      Authorization: `Bearer ${accessToken}`,
    });

    return response;
  } catch (error) {
    console.error("Error marking all notifications read:", error);
    return {
      status: "error",
      status_code: 500,
      message: "Failed to mark all notifications read",
      payload: {
        data: null,
        errors: [],
      },
    };
  }
};

export const deleteNotifications = async (
  request: DeleteNotificationRequest,
  accessToken: string
): Promise<APIResponse<null>> => {
  try {
    // Validasi request
    const validatedRequest = DeleteNotificationRequestSchema.parse(request);

    const response = await apiFetch<null>(
      "/notifications",
      "DELETE",
      {
        Authorization: `Bearer ${accessToken}`,
      },
      validatedRequest
    );

    return response;
  } catch (error) {
    console.error("Error deleting notifications:", error);
    return {
      status: "error",
      status_code: 500,
      message:
        error instanceof z.ZodError
          ? "Invalid request data"
          : "Failed to delete notifications",
      payload: {
        data: null,
        errors:
          error instanceof z.ZodError
            ? error.errors.map((e) => ({
                field: e.path.join("."),
                message: e.message,
              }))
            : [],
      },
    };
  }
};

export const getUnreadCount = async (
  accessToken: string
): Promise<APIResponse<UnreadCountResponse | null>> => {
  try {
    return await apiFetch<UnreadCountResponse>(
      "/notifications/unread-count",
      "GET",
      {
        Authorization: `Bearer ${accessToken}`,
      }
    );
  } catch (error) {
    console.error("Error fetching unread count:", error);
    return {
      status: "error",
      status_code: 500,
      message:
        error instanceof z.ZodError
          ? "Invalid response data"
          : "Failed to fetch unread count",
      payload: {
        data: null,
        errors:
          error instanceof z.ZodError
            ? error.errors.map((e) => ({
                field: e.path.join("."),
                message: e.message,
              }))
            : [],
      },
    };
  }
};
