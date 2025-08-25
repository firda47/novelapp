import {
  FilterNotificationRequest,
  NotificationRequest,
  NotificationResponse,
} from "@/src/lib/dtos/notification-dto";
import { SupabaseServerInstance } from "@/src/types";
import { PostgrestError } from "@supabase/supabase-js";

export interface NotificationModules {
  findNotificationsDynamic(
    user_id: number,
    fields: string[],
    filters: FilterNotificationRequest[],
    sort_by: string,
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { notifications: NotificationResponse[]; total: number } | null;
    error: PostgrestError | null;
  }>;

  markNotificationsRead(
    user_id: number,
    notification_ids: number[],
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  markAllNotificationsRead(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  deleteNotifications(
    user_id: number,
    notification_ids: number[],
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  getUnreadCount(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }>;
  /**
   * Create a new notification record
   * @param notification NotificationRequest to be created
   * @param supabase Supabase instance
   * @returns Promise with null data and error if any
   */
  createNotification(
    notification: NotificationRequest,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;
  // Method lain seperti findNovelById, createSubmission, dll.
}

class NotificationImplModules implements NotificationModules {
  async createNotification(
    notification: NotificationRequest,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const { error } = await (await supabase).from("notifications").insert({
      ...notification,
      created_at: new Date().toISOString(),
    });
    return { data: null, error };
  }

  async markNotificationsRead(
    user_id: number,
    notification_ids: number[],
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpdate = (await supabase)
      .from("notifications")
      .update({ is_read: true })
      .eq("source_user_id", user_id)
      .in("notification_id", notification_ids);
    const { error } = await execUpdate;
    if (error && error.code === "PGRST116") {
      return {
        data: null,
        error: {
          message: "No notifications found for the given IDs",
        } as PostgrestError,
      };
    }
    return { data: null, error };
  }

  async findNotificationsDynamic(
    user_id: number,
    fields: string[],
    filters: FilterNotificationRequest[],
    sort_by: string,
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { notifications: NotificationResponse[]; total: number } | null;
    error: PostgrestError | null;
  }> {
    try {
      const validTypes = [
        "submission_created",
        "submission_rejected",
        "review_approved",
        "review_rejected",
        "new_chapter",
        "global",
        "purchase_success",
        "purchase_failed",
        "top_up_success",
        "top_up_failed",
        "rewarded_mission_success",
        "rewarded_mission_failed",
        "earnings_update",
      ];

      let query = (await supabase)
        .from("notifications")
        .select(fields.join(","), { count: "exact" })
        .eq("source_user_id", user_id)
        .range((page - 1) * limit, page * limit - 1);

      // Filters
      for (const filter of filters) {
        switch (filter.field) {
          case "type":
            if (filter.op !== "equal") {
              throw new Error("type only supports equal operator");
            }
            if (!validTypes.includes(filter.value)) {
              throw new Error(`invalid notification type: ${filter.value}`);
            }
            query = query.eq("type", filter.value);
            break;
          case "is_read":
            if (filter.op !== "equal") {
              throw new Error("is_read only supports equal operator");
            }
            if (typeof filter.value !== "boolean") {
              throw new Error("is_read value must be a boolean");
            }
            query = query.eq("is_read", filter.value);
            break;
          case "created_at":
            const opMap: Record<string, string> = {
              equal: "eq",
              gt: "gt",
              gte: "gte",
              lt: "lt",
              lte: "lte",
            };

            const op = opMap[filter.op];
            if (!op) {
              throw new Error(`invalid operator: ${filter.op}`);
            }
            query = (query as any)[op]("created_at", filter.value) as any;
            break;
          default:
            throw new Error(`unsupported filter field: ${filter.field}`);
        }
      }

      // Sorting
      const sortField = sort_by === "created_at" ? "created_at" : "created_at";
      const ascending = sort_by === "created_at";
      query = query.order(sortField, { ascending });

      const { data, error, count } = await query;
      if (error) {
        return { data: null, error };
      }

      const notifications: NotificationResponse[] = (data || []).map(
        (n: any) => {
          const response: Partial<NotificationResponse> = {};
          for (const field of fields) {
            if (n[field] !== undefined) {
              // Check if the field exists in 'n'
              response[field as keyof NotificationResponse] = n[field];
            }
          }
          // Type assertion to ensure all required properties are present
          return response as NotificationResponse;
        }
      );

      return { data: { notifications, total: count || 0 }, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } as PostgrestError };
    }
  }

  async markAllNotificationsRead(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpdate = (await supabase)
      .from("notifications")
      .update({ is_read: true })
      .eq("source_user_id", user_id)
      .eq("is_read", false);
    const { error } = await execUpdate;
    return { data: null, error };
  }

  async deleteNotifications(
    user_id: number,
    notification_ids: number[],
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execDelete = (await supabase)
      .from("notifications")
      .delete()
      .eq("source_user_id", user_id)
      .in("notification_id", notification_ids);
    const { error } = await execDelete;
    if (error && error.code === "PGRST116") {
      return {
        data: null,
        error: {
          message: "No notifications found for the given IDs",
        } as PostgrestError,
      };
    }
    return { data: null, error };
  }

  async getUnreadCount(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }> {
    const execCount = (await supabase)
      .from("notifications")
      .select("notification_id", { count: "exact" })
      .eq("source_user_id", user_id)
      .eq("is_read", false);
    const { count, error } = await execCount;
    return { data: count || 0, error };
  }

  // Implementasi method lain seperti findNovelById, createSubmission, dll.
}

export function newNotificationModules(): NotificationImplModules {
  return new NotificationImplModules();
}
