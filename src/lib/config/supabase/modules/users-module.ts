import {
  UpdateUserRoleResponse,
  UserSecurity,
  UserSettingsResponse,
} from "@/src/lib/dtos/user-dto";
import { SupabaseServerInstance } from "@/src/types";
import { PostgrestError } from "@supabase/supabase-js";

export interface UserModules {
  findUserById(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserDynamicResponse | null;
    error: PostgrestError | null;
  }>;

  findUsersByIds(
    user_ids: number[],
    fields: string[],
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { users: UserDynamicResponse[]; total: number } | null;
    error: PostgrestError | null;
  }>;
  updateUserSecurity(
    user_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSecurity | null;
    error: PostgrestError | null;
  }>;
  findUsersDynamic(
    fields: string[],
    filters: {
      field: string;
      op: string;
      value?: any;
    }[],
    sort_by: string,
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { users: UserDynamicResponse[]; total: number } | null;
    error: PostgrestError | null;
  }>;

  updateUserRoles(
    user_ids: number[],
    role: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UpdateUserRoleResponse | null;
    error: PostgrestError | null;
  }>;

  updateUser(
    user_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserDynamicResponse | null;
    error: PostgrestError | null;
  }>;

  createUserSettings(
    user_id: number,
    settings: UserSettingsResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }>;

  updateUserSettings(
    user_id: number,
    settings: UserSettingsResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }>;

  getUserSettings(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }>;

  findSecurityByUserId(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSecurity | null;
    error: PostgrestError | null;
  }>;
}

class UserModulesImpl implements UserModules {
  async findSecurityByUserId(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSecurity | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("user_securitys")
      .select("*")
      .eq("source_user_id", user_id)
      .single();
    return { data, error };
  }

  async findUserById(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserDynamicResponse | null;
    error: PostgrestError | null;
  }> {
    const execUser = (await supabase)
      .from("user_profiles")
      .select("*")
      .eq("user_id", user_id)
      .single();
    const { data, error } = await execUser;
    if (error || !data) {
      return { data: null, error };
    }
    return { data, error: null };
  }

  async findUsersByIds(
    user_ids: number[],
    fields: string[],
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { users: UserDynamicResponse[]; total: number } | null;
    error: PostgrestError | null;
  }> {
    const selectedFields =
      fields.length > 0 ? fields : ["user_id", "display_name"];
    if (!selectedFields.includes("user_id")) {
      selectedFields.unshift("user_id");
    }

    const execUsers = (await supabase)
      .from("user_profiles")
      .select(selectedFields.join(","), { count: "exact" })
      .in("user_id", user_ids)
      .is("deleted_at", null)
      .range((page - 1) * limit, page * limit - 1);
    const { data, error, count } = (await execUsers) as {
      data: UserDynamicResponse[] | null;
      error: PostgrestError | null;
      count: number | null;
    };
    if (error || !data) {
      return { data: null, error };
    }
    return { data: { users: data, total: count || 0 }, error: null };
  }
  async updateUserSecurity(
    user_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSecurity | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("user_securitys")
      .update(updates)
      .eq("source_user_id", user_id);
    return { data, error };
  }
  // async findUsersDynamic(
  //   fields: string[],
  //   filters: {
  //     field: string;
  //     op: string;
  //     value: any;
  //   }[],
  //   sort_by: string,
  //   page: number,
  //   limit: number,
  //   supabase: SupabaseServerInstance
  // ): Promise<{
  //   data: { users: UserDynamicResponse[]; total: number } | null;
  //   error: PostgrestError | null;
  // }> {
  //   try {
  //     const selectedFields =
  //       fields.length > 0 ? fields : ["user_id", "display_name"];
  //     if (!selectedFields.includes("user_id")) {
  //       selectedFields.unshift("user_id");
  //     }

  //     let query = (await supabase)
  //       .from("user_profiles")
  //       .select(selectedFields.join(","), { count: "exact" })
  //       .range((page - 1) * limit, page * limit - 1);

  //     // Apply filters
  //     for (const filter of filters) {
  //       switch (filter.field) {
  //         case "created_at":
  //         case "coins":
  //         case "bookmark_count":
  //           const opMap: Record<string, string> = {
  //             equal: "eq",
  //             gt: "gt",
  //             gte: "gte",
  //             lt: "lt",
  //             lte: "lte",
  //           };
  //           const op = opMap[filter.op];
  //           if (!op) {
  //             throw new Error(
  //               `invalid operator for ${filter.field}: ${filter.op}`
  //             );
  //           }
  //           query = (query as any)[op](filter.field, filter.value);
  //           break;
  //         case "account_status":
  //           if (filter.op !== "equal") {
  //             throw new Error("account_status only supports equal operator");
  //           }
  //           query = query.eq("account_status", filter.value);
  //           break;
  //         default:
  //           throw new Error(`unsupported filter field: ${filter.field}`);
  //       }
  //     }

  //     // Sorting
  //     let sortField = "created_at";
  //     let ascending = false;
  //     switch (sort_by) {
  //       case "created_at":
  //         sortField = "created_at";
  //         ascending = true;
  //         break;
  //       case "created_at_desc":
  //         sortField = "created_at";
  //         ascending = false;
  //         break;
  //       case "coins":
  //         sortField = "coins";
  //         ascending = true;
  //         break;
  //       case "coins_desc":
  //         sortField = "coins";
  //         ascending = false;
  //         break;
  //       case "bookmark_count":
  //         sortField = "bookmark_count";
  //         ascending = true;
  //         break;
  //       case "bookmark_count_desc":
  //         sortField = "bookmark_count";
  //         ascending = false;
  //         break;
  //       default:
  //         sortField = "created_at";
  //         ascending = false;
  //     }
  //     query = query.order(sortField, { ascending });

  //     const { data, error, count } = (await query) as {
  //       data: UserDynamicResponse[] | null;
  //       error: PostgrestError | null;
  //       count: number | null;
  //     };
  //     if (error) {
  //       return { data: null, error };
  //     }
  //     return { data: { users: data || [], total: count || 0 }, error: null };
  //   } catch (err: any) {
  //     return { data: null, error: { message: err.message } as PostgrestError };
  //   }
  // }

  async findUsersDynamic(
    fields: string[],
    filters: {
      field: string;
      op: string;
      value: any;
    }[],
    sort_by: string,
    page: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { users: UserDynamicResponse[]; total: number } | null;
    error: PostgrestError | null;
  }> {
    try {
      // Default fields if none provided
      const selectedFields =
        fields.length > 0 ? fields : ["user_id", "display_name"];
      if (!selectedFields.includes("user_id")) {
        selectedFields.unshift("user_id");
      }

      // Initialize query with selected fields and pagination
      let query = (await supabase)
        .from("user_profiles")
        .select(selectedFields.join(","), { count: "exact" })
        .range((page - 1) * limit, page * limit - 1);

      // Apply filters
      for (const filter of filters) {
        const { field, op, value } = filter;

        // Map operators to Supabase query methods
        const opMap: Record<string, string> = {
          equal: "eq",
          gt: "gt",
          gte: "gte",
          lt: "lt",
          lte: "lte",
          contains: "ilike", // Use ilike for case-insensitive partial match
        };

        // Validate operator for the field
        const numericFields = [
          "user_id",
          "coins",
          "last_reading",
          "last_viewed",
          "bookmark_count",
          "age",
        ];
        const timestampFields = ["created_at", "updated_at", "deleted_at"];
        const textFields = [
          "display_name",
          "email",
          "photo_url",
          "fcm_token",
          "referral_code",
          "uid_supa",
          "country",
          "country_code",
        ];
        const booleanFields = [
          "weekly_package",
          "monthly_package",
          "yearly_package",
          "payment_beginner",
          "payment_event",
        ];
        const enumFields = ["role", "account_status", "gender"];

        if (textFields.includes(field)) {
          if (!["equal", "contains"].includes(op)) {
            throw new Error(`Invalid operator for ${field}: ${op}`);
          }
          if (op === "contains") {
            query = query.ilike(field, `%${value}%`);
          } else {
            query = query.eq(field, value);
          }
        } else if (
          numericFields.includes(field) ||
          timestampFields.includes(field)
        ) {
          if (!["equal", "gt", "gte", "lt", "lte"].includes(op)) {
            throw new Error(`Invalid operator for ${field}: ${op}`);
          }
          const supabaseOp = opMap[op];
          query = (query as any)[supabaseOp](field, value);
        } else if (
          booleanFields.includes(field) ||
          enumFields.includes(field)
        ) {
          if (op !== "equal") {
            throw new Error(`Only 'equal' operator is supported for ${field}`);
          }
          query = query.eq(field, value);
        } else {
          throw new Error(`Unsupported filter field: ${field}`);
        }
      }

      // Apply sorting
      let sortField = "created_at";
      let ascending = false;
      switch (sort_by) {
        case "created_at":
          sortField = "created_at";
          ascending = true;
          break;
        case "created_at_desc":
          sortField = "created_at";
          ascending = false;
          break;
        case "updated_at":
          sortField = "updated_at";
          ascending = true;
          break;
        case "updated_at_desc":
          sortField = "updated_at";
          ascending = false;
          break;
        case "coins":
          sortField = "coins";
          ascending = true;
          break;
        case "coins_desc":
          sortField = "coins";
          ascending = false;
          break;
        case "bookmark_count":
          sortField = "bookmark_count";
          ascending = true;
          break;
        case "bookmark_count_desc":
          sortField = "bookmark_count";
          ascending = false;
          break;
        case "age":
          sortField = "age";
          ascending = true;
          break;
        case "age_desc":
          sortField = "age";
          ascending = false;
          break;
        default:
          sortField = "created_at";
          ascending = false;
      }
      query = query.order(sortField, { ascending });

      // Execute query
      const { data, error, count } = (await query) as {
        data: UserDynamicResponse[] | null;
        error: PostgrestError | null;
        count: number | null;
      };

      if (error) {
        return { data: null, error };
      }

      return { data: { users: data || [], total: count || 0 }, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } as PostgrestError };
    }
  }
  async updateUserRoles(
    user_ids: number[],
    role: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UpdateUserRoleResponse | null;
    error: PostgrestError | null;
  }> {
    const response: UpdateUserRoleResponse = { successful: [], failed: [] };

    for (const user_id of user_ids) {
      const { data: user, error: findError } = await (await supabase)
        .from("user_profiles")
        .select("user_id, account_status")
        .eq("user_id", user_id)
        .is("deleted_at", null)
        .neq("account_status", "banned")
        .single();
      if (findError || !user) {
        response.failed.push({
          user_id,
          reason: "user not found or banned",
        });
        continue;
      }

      const { error: updateError } = await (await supabase)
        .from("user_profiles")
        .update({ role })
        .eq("user_id", user_id);
      if (updateError) {
        response.failed.push({
          user_id,
          reason: `failed to update role: ${updateError.message}`,
        });
        continue;
      }

      response.successful.push(user_id);
    }

    return { data: response, error: null };
  }

  async updateUser(
    user_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserDynamicResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("user_profiles")
      .update(updates)
      .eq("user_id", user_id)
      .select("*")
      .single();
    if (error || !data) {
      return { data: null, error };
    }
    return { data, error: null };
  }

  async createUserSettings(
    user_id: number,
    settings: UserSettingsResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (
      await supabase
    )
      .from("user_settings")
      .insert({ ...settings, user_id })
      .select("*")
      .single();
    if (error || !data) {
      return { data: null, error };
    }
    return { data, error: null };
  }

  async updateUserSettings(
    user_id: number,
    settings: UserSettingsResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("user_settings")
      .update(settings)
      .eq("user_id", user_id)
      .select("*")
      .single();
    if (error || !data) {
      return { data: null, error };
    }
    return { data, error: null };
  }

  async getUserSettings(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UserSettingsResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("user_settings")
      .select("*")
      .eq("user_id", user_id)
      .single();
    if (error || !data) {
      return { data: null, error };
    }
    return { data, error: null };
  }
}

export function newUserModules(): UserModules {
  return new UserModulesImpl();
}
