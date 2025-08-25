import {
  APIResponse,
  IPagination,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import { Session } from "next-auth";
import { cookies } from "next/headers";
import { newNotificationModules } from "../../config/supabase/modules/notifications_modules";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  GetNotificationsRequest,
  NotificationResponse,
  MarkNotificationReadRequest,
  DeleteNotificationRequest,
  UnreadCountResponse,
} from "../../dtos/notification-dto";
import {
  GetNotificationsRequestSchema,
  MarkNotificationReadRequestSchema,
  DeleteNotificationRequestSchema,
} from "../../validations/notification-validation";

export const getNotificationsDynamic = async (
  ck: ReturnType<typeof cookies>,
  request: GetNotificationsRequest,
  session: Session
): Promise<APIResponse<NotificationResponse[] | null>> => {
  try {
    // Validasi input
    const validatedData = GetNotificationsRequestSchema.parse(request);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNotificationModules();
    const userId = session.user.user_id;

    if (!userId) {
      return MISSING_SESSION as APIResponse<null>;
    }

    // Default fields jika tidak disediakan
    const fields = validatedData.fields || [
      "notification_id",
      "type",
      "title",
      "message",
      "is_read",
      "created_at",
    ];
    const page = validatedData.page || 1;
    const limit = validatedData.limit || 10;

    // Panggil NovelModules
    const { data, error } = await mod.findNotificationsDynamic(
      userId!,
      fields,
      validatedData.filters || [],
      validatedData.sort_by || "created_at_desc",
      page,
      limit,
      supabase
    );

    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch notifications");
    }

    const { notifications, total } = data;
    const totalPages = Math.ceil(total / limit);
    const nextPage = page < totalPages ? page + 1 : null;

    const pagination: IPagination = {
      has_next_page: page < totalPages,
      next_page: nextPage ? nextPage : undefined,
      current_page: page,
      total_pages: totalPages,
      total_items: total,
    };

    return {
      message: "Notifications fetched successfully",
      payload: {
        data: notifications,
        errors: [],
        pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch notifications");
  }
};

export const markNotificationsRead = async (
  ck: ReturnType<typeof cookies>,
  request: MarkNotificationReadRequest,
  session: Session
): Promise<APIResponse<null>> => {
  try {
    const validatedData = MarkNotificationReadRequestSchema.parse(request);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNotificationModules();
    const userId = session.user.user_id;
    if (!userId) {
      return MISSING_SESSION as APIResponse<null>;
    }
    const { error } = await mod.markNotificationsRead(
      userId,
      validatedData.notification_ids,
      supabase
    );
    if (error) {
      return mapSupabaseError(error, "Failed to mark notifications as read");
    }

    return {
      message: "Notifications marked as read successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to mark notifications as read");
  }
};

export const markAllNotificationsRead = async (
  ck: ReturnType<typeof cookies>,
  session: Session
): Promise<APIResponse<null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newNotificationModules();
    const userId = session.user.user_id;
    if (!userId) {
      return MISSING_SESSION as APIResponse<null>;
    }
    const { error } = await mod.markAllNotificationsRead(userId, supabase);
    if (error) {
      return mapSupabaseError(
        error,
        "Failed to mark all notifications as read"
      );
    }

    return {
      message: "All notifications marked as read successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to mark all notifications as read");
  }
};

export const deleteNotifications = async (
  ck: ReturnType<typeof cookies>,
  request: DeleteNotificationRequest,
  session: Session
): Promise<APIResponse<null>> => {
  try {
    const validatedData = DeleteNotificationRequestSchema.parse(request);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNotificationModules();
    const userId = session.user.user_id;
    if (!userId) {
      return MISSING_SESSION as APIResponse<null>;
    }
    const { error } = await mod.deleteNotifications(
      userId,
      validatedData.notification_ids,
      supabase
    );
    if (error) {
      return mapSupabaseError(error, "Failed to delete notifications");
    }

    return {
      message: "Notifications deleted successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to delete notifications");
  }
};

export const getUnreadCount = async (
  ck: ReturnType<typeof cookies>,
  session: Session
): Promise<APIResponse<UnreadCountResponse | null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newNotificationModules();
    const userId = session.user.user_id;
    if (!userId) {
      return MISSING_SESSION as APIResponse<null>;
    }
    const { data, error } = await mod.getUnreadCount(userId, supabase);
    if (error) {
      return mapSupabaseError(error, "Failed to get unread count");
    }

    return {
      message: "Unread count fetched successfully",
      payload: {
        data: {
          count: data,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to get unread count");
  }
};
