import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import {
  GetUsersRequest,
  GetUsersByIDsRequest,
  UpdateUserRoleRequest,
  UpdateUserRoleResponse,
  UpdateUserRequest,
  UserSettingsRequest,
  UserSettingsResponse,
  PortfolioResponse,
  StatisticsRequest,
  TotalStatisticsResponse,
  TrendsResponse,
} from "../dtos/user-dto";

import { UserRepository } from "../interface/user-interface";
import { Session } from "next-auth";
import { MODE } from "../config/config";
import {
  getUsers as getUserRest,
  updateUser as updateUserRest,
  updateUserSettings as updateUserSettingsRest,
  createUserSettings as createUserSettingsRest,
  getUsersByIds as GetUserByIdsRest,
  getUserSettings as getUserSettingsRest,
  getUserProfile as getUserProfileRest,
  updateUserRoles as updateUserRolesRest,
  getPortfolio as getPortfolioRest,
  getNovelStatistics as getNovelStatisticsRest,
  getTopNovelStatistics as getTopNovelStatisticsRest,
  getTopTotalStatistics as getTopTotalStatisticsRest,
  getTotalStatistics as getTotalStatisticsRest,
  getTotalTrends as getTotalTrendsRest,
  getTrends as getTrendsRest,
} from "../services/server/user-service";
import {
  getUsers as getUsersSupabase,
  getUserProfile as getUserProfileSupabase,
  getUsersByIds as getUserByIdsSupabase,
  createUserSettings as createUserSettingsSupabase,
  updateUser as updateUserSupabase,
  updateUserRoles as updateUserRolesSupabase,
  updateUserSettings as updateUserSettingsSupabase,
  getUserSettings as getUserSettingsSupabase,
  getPortfolio as getPortfolioSupabase,
  getNovelStatistics as getNovelStatisticsSupabase,
  getTotalStatistics as getTotalStatisticsSupabase,
  getTrends as getTrendsSupabase,
} from "../services/server/user-supabase-service";
import { withCache } from "@/src/utils/withCache";
import { NovelStatisticsResponse } from "../validations/user-validation";
class UserRepositoryRestImpl implements UserRepository {
  async getTotalStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TotalStatisticsResponse | null>> {
    return await getTotalStatisticsRest(req, session.accessToken ?? "");
  }
  async getNovelStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<NovelStatisticsResponse[] | null>> {
    return await getNovelStatisticsRest(req, session.accessToken ?? "");
  }
  async getTrends(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TrendsResponse[] | null>> {
    return await getTrendsRest(req, session.accessToken ?? "");
  }
  async getPortfolio(
    cookies: CookiesInstance,
    session: Session,
    userId: number,
    viewerId: number
  ): Promise<APIResponse<PortfolioResponse | null>> {
    return await getPortfolioRest(userId, session.accessToken ?? "");
  }
  async getUsers(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>> {
    return await getUserRest(data, session.accessToken ?? "");
  }
  async getUsersByIds(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersByIDsRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>> {
    return await GetUserByIdsRest(data, session.accessToken ?? "");
  }
  async updateUserRoles(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRoleRequest
  ): Promise<APIResponse<UpdateUserRoleResponse | null>> {
    return await updateUserRolesRest(data, session.accessToken ?? "");
  }
  async updateUser(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRequest,
    deviceId: string
  ): Promise<APIResponse<UserDynamicResponse | null>> {
    return await updateUserRest(data, deviceId, session.accessToken ?? "");
  }
  async getUserProfile(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserDynamicResponse | null>> {
    return await getUserProfileRest(session.accessToken ?? "");
  }
  async updateUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return await updateUserSettingsRest(data, session.accessToken ?? "");
  }
  async createUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return await createUserSettingsRest(data, session.accessToken ?? "");
  }

  async getUserSettings(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return await getUserSettingsRest(session.accessToken ?? "");
  }
}

class UserRepositorySupabaseImpl implements UserRepository {
  async getTotalStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TotalStatisticsResponse | null>> {
    return await getTotalStatisticsSupabase(cookies, session, req);
  }
  async getNovelStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<NovelStatisticsResponse[] | null>> {
    return await getNovelStatisticsSupabase(cookies, session, req);
  }
  async getTrends(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TrendsResponse[] | null>> {
    return await getTrendsSupabase(cookies, session, req);
  }
  async getUserSettings(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return await getUserSettingsSupabase(cookies, session);
  }
  async updateUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return updateUserSettingsSupabase(cookies, session, data);
  }
  async getUsers(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>> {
    return await getUsersSupabase(cookies, session, data);
  }

  async getUsersByIds(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersByIDsRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>> {
    return withCache(
      () => getUserByIdsSupabase(cookies, session, data),
      ["users", `ids_${data.user_ids.join("_")}_page_${data.page}`],
      ["users_by_ids"]
    );
  }

  async updateUserRoles(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRoleRequest
  ): Promise<APIResponse<UpdateUserRoleResponse | null>> {
    return updateUserRolesSupabase(cookies, session, data);
  }

  async updateUser(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRequest,
    deviceId: string
  ): Promise<APIResponse<UserDynamicResponse | null>> {
    return updateUserSupabase(cookies, session, data, deviceId);
  }

  async getUserProfile(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserDynamicResponse | null>> {
    return withCache(
      () => getUserProfileSupabase(cookies, session),
      [
        "user_profile",
        session?.user?.user_id ? session.user.user_id.toString() : "default",
      ],
      ["user_profile"]
    );
  }

  async createUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>> {
    return createUserSettingsSupabase(cookies, session, data);
  }
  async getPortfolio(
    cookies: CookiesInstance,
    session: Session,
    userId: number,
    viewerId: number
  ): Promise<APIResponse<PortfolioResponse | null>> {
    return getPortfolioSupabase(cookies, session, userId, viewerId);
  }
}

export function newUserRepository():
  | UserRepositorySupabaseImpl
  | UserRepositoryRestImpl {
  if (MODE === "supabase") return new UserRepositorySupabaseImpl();
  return new UserRepositorySupabaseImpl();
}
