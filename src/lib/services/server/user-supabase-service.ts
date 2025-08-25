import {
  APIResponse,
  IPagination,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import { Pagination, PostgrestError } from "@supabase/supabase-js";
import { Session } from "next-auth";
import { cookies } from "next/headers";
import { newUserModules } from "../../config/supabase/modules/users-module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  GetUsersRequest,
  GetUsersByIDsRequest,
  UpdateUserRoleRequest,
  UpdateUserRoleResponse,
  UpdateUserRequest,
  UserSettingsRequest,
  UserSettingsResponse,
  PortfolioResponse,
  TotalStatisticsResponse,
  StatisticsRequest,
  TrendsResponse,
} from "../../dtos/user-dto";
import {
  GetUsersRequestSchema,
  GetUsersByIDsRequestSchema,
  UpdateUserRoleRequestSchema,
  UpdateUserRequestSchema,
  UserSettingsRequestSchema,
  NovelStatisticsResponse,
} from "../../validations/user-validation";
import { newUserRepository } from "../../repository/user-repository";
import { CookiesInstance } from "@/src/types";
import { revalidateTag } from "next/cache";
import bcrypt from "bcrypt";

export const getUsers = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  request: GetUsersRequest
): Promise<APIResponse<UserDynamicResponse[] | null>> => {
  try {
    const validatedData = GetUsersRequestSchema.parse(request);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    if (!session.user.user_id) {
      return MISSING_SESSION as APIResponse<null>;
    }
    // Validasi admin
    const { data: admin, error: adminError } = await mod.findUserById(
      session.user.user_id,
      supabase
    );
    if (adminError || !admin || admin.role !== "admin") {
      return {
        message: "Unauthorized: only admin can fetch users",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "role" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    const { data, error } = await mod.findUsersDynamic(
      validatedData.fields || [],
      validatedData.filters || [],
      validatedData.sort_by || "created_at_desc",
      validatedData.page,
      validatedData.limit,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch users");
    }

    const { users, total } = data;
    const totalPages = Math.ceil(total / validatedData.limit);
    const nextPage =
      validatedData.page < totalPages ? validatedData.page + 1 : null;

    const pagination: IPagination = {
      has_next_page: validatedData.page < totalPages,
      next_page: nextPage ? nextPage : undefined,
      current_page: validatedData.page,
      total_pages: totalPages,
      total_items: total,
    };

    return {
      message: "Users fetched successfully",
      payload: {
        data: users,
        errors: [],
        pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to fetch users");
  }
};

export const getUsersByIds = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  req: GetUsersByIDsRequest
): Promise<APIResponse<UserDynamicResponse[] | null>> => {
  try {
    const validatedData = GetUsersByIDsRequestSchema.parse(req);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    if (!session.user.user_id) {
      return MISSING_SESSION as APIResponse<null>;
    }
    // Validasi admin
    const { data: admin, error: adminError } = await mod.findUserById(
      session.user.user_id,
      supabase
    );
    if (adminError || !admin || admin.role !== "admin") {
      return {
        message: "Unauthorized: only admin can fetch users",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "role" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    const { data, error } = await mod.findUsersByIds(
      validatedData.user_ids,
      validatedData.fields || [],
      validatedData.page,
      validatedData.limit,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch users");
    }

    const { users, total } = data;
    const totalPages = Math.ceil(total / validatedData.limit);
    const nextPage =
      validatedData.page < totalPages ? validatedData.page + 1 : null;

    const pagination: IPagination = {
      has_next_page: validatedData.page < totalPages,
      next_page: nextPage ? nextPage : undefined,
      current_page: validatedData.page,
      total_pages: totalPages,
      total_items: total,
    };

    return {
      message: "Users fetched successfully",
      payload: {
        data: users,
        errors: [],
        pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch users");
  }
};

export const updateUserRoles = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  req: UpdateUserRoleRequest
): Promise<APIResponse<UpdateUserRoleResponse | null>> => {
  try {
    const validatedData = UpdateUserRoleRequestSchema.parse(req);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();

    if (!session.user.user_id) {
      return MISSING_SESSION as APIResponse<null>;
    }
    // Validasi admin
    const { data: admin, error: adminError } = await mod.findUserById(
      session.user.user_id,
      supabase
    );
    if (adminError || !admin || admin.role !== "admin") {
      return {
        message: "Unauthorized: only admin can update roles",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "role" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Validasi user_ids tidak mengandung ID khusus (misalnya ID 4)
    if (validatedData.user_ids.includes(4)) {
      return {
        message: "Unexpected error",
        payload: {
          data: null,
          errors: [{ message: "Invalid user ID", field: "user_ids" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const { data, error } = await mod.updateUserRoles(
      validatedData.user_ids,
      validatedData.role,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to update user roles");
    }

    return {
      message: "User roles updated successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update user roles");
  }
};

export const updateUser = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  data: UpdateUserRequest,
  deviceId: string
): Promise<APIResponse<UserDynamicResponse | null>> => {
  try {
    const validatedData = UpdateUserRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    const userId = session?.user?.user_id;

    if (!userId) return MISSING_SESSION as APIResponse<null>;

    // Ambil data user
    const { data: user, error: userError } = await mod.findUserById(
      userId,
      supabase
    );
    if (userError || !user) {
      return mapSupabaseError(userError, "User not found");
    }

    // Validasi akses
    if (user.role !== "admin" && user.user_id !== userId) {
      return {
        message: "Unauthorized: cannot update other users",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "user_id" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Siapkan update profile umum
    const updates: Record<string, any> = {};
    if (validatedData.display_name)
      updates.display_name = validatedData.display_name;
    if (validatedData.photo_url) updates.photo_url = validatedData.photo_url;
    if (validatedData.fcm_token) updates.fcm_token = validatedData.fcm_token;
    if (validatedData.role) updates.role = validatedData.role;
    updates.updated_at = new Date().toISOString();

    // Gabungkan update auth (email/password)
    const authUpdates: { email?: string; password?: string } = {};

    // Jika ingin ganti password
    if (validatedData.old_password && validatedData.new_password) {
      const { data: security, error: secError } =
        await mod.findSecurityByUserId(userId, supabase);

      if (secError || !security) {
        return mapSupabaseError(secError, "Failed to find user security");
      }

      const isSamePassword = await bcrypt.compare(
        validatedData.old_password,
        security.password_hash
      );

      if (!isSamePassword) {
        return {
          message: "Old password is incorrect",
          payload: {
            data: null,
            errors: [
              {
                message: "Old password is incorrect",
                field: "old_password",
              },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }

      // Tambahkan password ke authUpdates
      authUpdates.password = validatedData.new_password;

      // Simpan hash baru jika Anda punya tabel keamanan
      const newHashPassword = await bcrypt.hash(validatedData.new_password, 10);
      const { data, error } = await mod.updateUserSecurity(
        userId,
        { password_hash: newHashPassword },
        supabase
      );
      if (error) {
        return mapSupabaseError(error, "Failed to update user security");
      }
    }

    // Jika ingin update email
    if (validatedData.email) {
      authUpdates.email = validatedData.email;
    }

    // Jalankan update auth hanya jika perlu
    if (Object.keys(authUpdates).length > 0) {
      // console.log("🚀 ~ authUpdates:", authUpdates);
      const { error: authError } = await (
        await supabase
      ).auth.updateUser(authUpdates);
      // console.log("🚀 ~ authError:", authError);

      if (authError) {
        return {
          message: "Failed to update auth data",
          payload: {
            data: null,
            errors: [{ message: authError.message, field: "auth" }],
          },
          status: "error",
          status_code: 400,
        };
      }
    }

    // Update data user umum
    const { data: updatedUser, error } = await mod.updateUser(
      userId,
      updates,
      supabase
    );
    if (error || !updatedUser) {
      return mapSupabaseError(error, "Failed to update user");
    }

    // Anonim? Sembunyikan email
    if (
      updatedUser.is_anonymous ||
      updatedUser.account_status === "anonymous"
    ) {
      updatedUser.email = undefined;
    }

    revalidateTag("user_profile");

    return {
      message: "User updated successfully",
      payload: {
        data: updatedUser,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update user");
  }
};

export const getUserProfile = async (
  ck: ReturnType<typeof cookies>,
  session: Session
): Promise<APIResponse<UserDynamicResponse | null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    const userId = session?.user?.user_id;
    if (!userId) return MISSING_SESSION as APIResponse<null>;
    const { data, error } = await mod.findUserById(userId, supabase);
    if (error || !data) {
      return mapSupabaseError(error, "User not found");
    }

    // Sembunyikan email untuk pengguna anonim
    if (data.is_anonymous || data.account_status === "anonymous") {
      data.email = undefined;
    }

    return {
      message: "User profile fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch user profile");
  }
};

export const createUserSettings = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  req: UserSettingsRequest
): Promise<APIResponse<UserSettingsResponse | null>> => {
  try {
    const validatedData = UserSettingsRequestSchema.parse(req);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    const userId = session.user.user_id;
    if (!userId) return MISSING_SESSION as APIResponse<null>;
    // Cek apakah pengaturan sudah ada
    const { data: existingSettings, error: settingsError } =
      await mod.getUserSettings(userId, supabase);
    if (existingSettings && !settingsError) {
      return {
        message: "User settings already exist",
        payload: {
          data: null,
          errors: [{ message: "Settings exist", field: "user_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const { data, error } = await mod.createUserSettings(
      userId,
      validatedData,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to create user settings");
    }

    return {
      message: "User settings created successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to create user settings");
  }
};

export async function getUserSettings(
  cookies: CookiesInstance,
  session: Session
): Promise<APIResponse<UserSettingsResponse | null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    if (!session.user.user_id) return MISSING_SESSION as APIResponse<null>;
    const mod = newUserModules();

    const { data, error } = await mod.getUserSettings(
      session.user.user_id,
      supabase
    );

    if (error && !error.details.includes("The result contains 0 rows")) {
      return mapSupabaseError(error, "Failed to fetch user settings");
    }

    const payload: UserSettingsResponse = data
      ? data
      : {
          communication_emails: false,
          enable_share: false,
          marketing_emails: false,
          mobile_notifications: false,
          notification_settings_type: "all",
          revenue_detail_level: "monthly",
          revenue_visibility: "detailed",
          security_emails: false,
          show_team: false,
          show_top_novels: false,
          social_emails: false,
          time_zone: "UTC",
        };

    return {
      message: "User settings fetched successfully",
      payload: {
        data: payload,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch user settings");
  }
}
export const updateUserSettings = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  req: UserSettingsRequest
): Promise<APIResponse<UserSettingsResponse | null>> => {
  try {
    const validatedData = UserSettingsRequestSchema.parse(req);
    const supabase = createClientWitoutCookies(ck);
    const mod = newUserModules();
    const userId = session?.user?.user_id;
    if (!userId) return MISSING_SESSION as APIResponse<null>;

    const { data, error } = await mod.updateUserSettings(
      userId,
      validatedData,
      supabase
    );

    if (error) {
      if (!error.details.includes("The result contains 0 rows")) {
        return mapSupabaseError(error, "Failed to update user settings");
      } else {
        const { data, error } = await mod.createUserSettings(
          userId,
          validatedData,
          supabase
        );

        if (error || !data) {
          return mapSupabaseError(error, "Failed to create user settings");
        }
        return {
          message: "User settings Updated successfully",
          payload: {
            data,
            errors: [],
          },
          status: "success",
          status_code: 200,
        };
      }
    }

    return {
      message: "User settings updated successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update user settings");
  }
};

export async function getPortfolio(
  cookies: CookiesInstance,
  session: Session,
  userId: number,
  viewerId: number
): Promise<APIResponse<PortfolioResponse | null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    if (!session.user.user_id)
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };

    const mod = newUserModules();
    const { data: settings, error: settingsError } = await mod.getUserSettings(
      userId,
      supabase
    );
    if (
      settingsError &&
      !settingsError.details.includes("The result contains 0 rows")
    ) {
      return mapSupabaseError(settingsError, "Failed to fetch user settings");
    }
    let fallbackSettings: UserSettingsResponse | undefined;

    if (!settings) {
      fallbackSettings = {
        communication_emails: false,
        enable_share: false,
        marketing_emails: false,
        mobile_notifications: false,
        notification_settings_type: "all",
        revenue_detail_level: "yearly",
        revenue_visibility: "detailed",
        security_emails: false,
        show_team: false,
        show_top_novels: false,
        social_emails: false,
        time_zone: "UTC",
      };
    } else {
      fallbackSettings = settings;
    }

    const { data: userProfile, error: profileError } = await mod.findUserById(
      userId,
      supabase
    );

    if (profileError || !userProfile) {
      return mapSupabaseError(profileError, "User not found");
    }

    const portfolio: PortfolioResponse = {
      user_id: userId,
      display_name: userProfile.display_name ?? "",
      revenue_visibility:
        settings?.revenue_visibility ??
        fallbackSettings?.revenue_visibility ??
        "detailed",
      total_statistics: null,
      novel_statistics: [],
      top_novels: [],
      team: null,
    };

    // Check authorization
    const isAuthorized =
      viewerId === userId ||
      userProfile.role === "admin" ||
      userProfile.role === "official";
    let teamAuthorized = false;
    if (!isAuthorized) {
      const { data: teamMember, error: teamError } = await (await supabase)
        .from("team_members")
        .select("*")
        .eq("source_user_id", viewerId)
        .in("role", ["admin", "leader", "editor"])
        .eq(
          "source_team_id",
          `(SELECT source_team_id FROM novels WHERE source_creator_id = ${userId})`
        )
        .single();
      if (!teamError && teamMember) teamAuthorized = true;
    }

    if (
      !isAuthorized &&
      !teamAuthorized &&
      (!fallbackSettings.enable_share ||
        fallbackSettings.revenue_visibility === "none")
    ) {
      return {
        message: "Portfolio fetched successfully",
        payload: { data: portfolio, errors: [] },
        status: "success",
        status_code: 200,
      };
    }

    // Fetch team info if enabled
    if (fallbackSettings.show_team) {
      const { data: team, error: teamError } = await (await supabase)
        .from("teams")
        .select("team_id, team_name")
        .eq("source_created_by_id", userId)
        .single();
      if (!teamError && team) {
        portfolio.team = { team_id: team.team_id, team_name: team.team_name };
      }
    }

    // Fetch total statistics if revenue visibility allows
    if (fallbackSettings.revenue_visibility !== "none") {
      const { data: totalStats, error: statsError } = await (
        await supabase
      )
        .rpc("get_total_statistics", {
          p_user_id: userId,
          p_team_id: portfolio.team?.team_id || 0,
          p_detail_level: fallbackSettings.revenue_detail_level,
        })
        .single();
      if (!statsError && totalStats && Object.keys(totalStats).length > 0) {
        portfolio.total_statistics = totalStats as TotalStatisticsResponse;
      }
    }

    // Fetch novel statistics for detailed visibility
    if (fallbackSettings.revenue_visibility === "detailed") {
      const { data: novelStats, error: novelError } = await (
        await supabase
      ).rpc("get_novel_statistics_by_period", {
        p_user_id: userId,
        p_team_id: portfolio.team?.team_id || 0,
        p_detail_level: fallbackSettings.revenue_detail_level,
      });
      if (!novelError && novelStats) {
        portfolio.novel_statistics = novelStats;
      }
    }

    // Fetch top novels if enabled
    if (fallbackSettings.show_top_novels) {
      const { data: topNovels, error: topError } = await (
        await supabase
      )
        .rpc("get_top_novels_for_portfolio", {
          p_user_id: userId,
          p_team_id: portfolio.team?.team_id || 0,
        })
        .limit(3);
      if (!topError && topNovels) {
        portfolio.top_novels = topNovels;
      }
    }

    return {
      message: "Portfolio fetched successfully",
      payload: { data: portfolio, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch portfolio");
  }
}

export async function getTotalStatistics(
  cookies: CookiesInstance,
  session: Session,
  req: StatisticsRequest
): Promise<APIResponse<TotalStatisticsResponse | null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    if (!session.user.user_id) {
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };
    }

    const mod = newUserModules();
    const { data: settings, error: settingsError } = await mod.getUserSettings(
      session.user.user_id,
      supabase
    );
    if (
      settingsError &&
      !settingsError.details.includes("The result contains 0 rows")
    ) {
      return mapSupabaseError(settingsError, "Failed to fetch user settings");
    }
    let fallbackSettings: UserSettingsResponse | undefined;

    if (!settings) {
      fallbackSettings = {
        communication_emails: false,
        enable_share: false,
        marketing_emails: false,
        mobile_notifications: false,
        notification_settings_type: "all",
        revenue_detail_level: "yearly",
        revenue_visibility: "detailed",
        security_emails: false,
        show_team: false,
        show_top_novels: false,
        social_emails: false,
        time_zone: "UTC",
      };
    } else {
      fallbackSettings = settings;
    }

    const period =
      req.period === "custom" && !req.start_date
        ? fallbackSettings.revenue_detail_level
        : req.period;
    const teamId = 0;

    const { data, error } = (await (
      await supabase
    )
      .rpc("get_total_statistics", {
        p_user_id: session.user.user_id,
        p_team_id: teamId,
        p_period: period,
        p_start_date: req.start_date,
        p_end_date: req.end_date,
      })
      .single()) as {
      data: TotalStatisticsResponse | null;
      error: PostgrestError | null;
    };

    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch total statistics");
    }

    return {
      message: "Total statistics fetched successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch total statistics");
  }
}

export async function getNovelStatistics(
  cookies: CookiesInstance,
  session: Session,
  req: StatisticsRequest
): Promise<APIResponse<NovelStatisticsResponse[] | null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    if (!session.user.user_id) {
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };
    }

    const mod = newUserModules();
    const { data: settings, error: settingsError } = await mod.getUserSettings(
      session.user.user_id,
      supabase
    );
    if (
      settingsError &&
      !settingsError.details.includes("The result contains 0 rows")
    ) {
      return mapSupabaseError(settingsError, "Failed to fetch user settings");
    }
    let fallbackSettings: UserSettingsResponse | undefined;

    if (!settings) {
      fallbackSettings = {
        communication_emails: false,
        enable_share: false,
        marketing_emails: false,
        mobile_notifications: false,
        notification_settings_type: "all",
        revenue_detail_level: "yearly",
        revenue_visibility: "detailed",
        security_emails: false,
        show_team: false,
        show_top_novels: false,
        social_emails: false,
        time_zone: "UTC",
      };
    } else {
      fallbackSettings = settings;
    }

    const period =
      req.period === "custom" && !req.start_date
        ? fallbackSettings.revenue_detail_level
        : req.period;
    const teamId = 0;

    const { data, error } = await (
      await supabase
    ).rpc("get_novel_statistics_by_period", {
      p_user_id: session.user.user_id,
      p_team_id: teamId,
      p_novel_id: req.novel_id,
      p_period: period,
      p_start_date: req.start_date,
      p_end_date: req.end_date,
    });

    if (error) {
      return mapSupabaseError(error, "Failed to fetch novel statistics");
    }

    return {
      message: "Novel statistics fetched successfully",
      payload: { data: data || [], errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch novel statistics");
  }
}

export async function getTrends(
  cookies: CookiesInstance,
  session: Session,
  req: StatisticsRequest
): Promise<APIResponse<TrendsResponse[] | null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    if (!session.user.user_id) {
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };
    }

    const mod = newUserModules();
    const { data: settings, error: settingsError } = await mod.getUserSettings(
      session.user.user_id,
      supabase
    );
    if (
      settingsError &&
      !settingsError.details.includes("The result contains 0 rows")
    ) {
      return mapSupabaseError(settingsError, "Failed to fetch user settings");
    }
    let fallbackSettings: UserSettingsResponse | undefined;

    if (!settings) {
      fallbackSettings = {
        communication_emails: false,
        enable_share: false,
        marketing_emails: false,
        mobile_notifications: false,
        notification_settings_type: "all",
        revenue_detail_level: "yearly",
        revenue_visibility: "detailed",
        security_emails: false,
        show_team: false,
        show_top_novels: false,
        social_emails: false,
        time_zone: "UTC",
      };
    } else {
      fallbackSettings = settings;
    }

    const period =
      req.period === "custom" && !req.start_date
        ? fallbackSettings.revenue_detail_level
        : req.period;
    const teamId = 0;
    const startDate =
      req.period === "custom" && req.start_date
        ? req.start_date
        : new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString();
    const endDate =
      req.period === "custom" && req.end_date
        ? req.end_date
        : new Date().toISOString();

    const { data, error } = await (
      await supabase
    ).rpc("get_trends", {
      p_user_id: session.user.user_id,
      p_team_id: teamId,
      p_start_date: startDate,
      p_end_date: endDate,
      p_detail_level: fallbackSettings.revenue_detail_level,
    });

    if (error) {
      return mapSupabaseError(error, "Failed to fetch trends");
    }

    return {
      message: "Trends fetched successfully",
      payload: { data: data || [], errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch trends");
  }
}
