import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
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
import { NovelStatisticsResponse } from "../validations/user-validation";

export interface UserRepository {
  updateUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>>;
  getPortfolio(
    cookies: CookiesInstance,
    session: Session,
    userId: number,
    viewerId: number
  ): Promise<APIResponse<PortfolioResponse | null>>;
  getUsers(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>>;

  getUsersByIds(
    cookies: CookiesInstance,
    session: Session,
    data: GetUsersByIDsRequest
  ): Promise<APIResponse<UserDynamicResponse[] | null>>;

  updateUserRoles(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRoleRequest
  ): Promise<APIResponse<UpdateUserRoleResponse | null>>;

  updateUser(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateUserRequest,
    deviceId: string
  ): Promise<APIResponse<UserDynamicResponse | null>>;

  getUserProfile(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserDynamicResponse | null>>;

  createUserSettings(
    cookies: CookiesInstance,
    session: Session,
    data: UserSettingsRequest
  ): Promise<APIResponse<UserSettingsResponse | null>>;

  getUserSettings(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<UserSettingsResponse | null>>;

  getTotalStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TotalStatisticsResponse | null>>;
  getNovelStatistics(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<NovelStatisticsResponse[] | null>>;
  getTrends(
    cookies: CookiesInstance,
    session: Session,
    req: StatisticsRequest
  ): Promise<APIResponse<TrendsResponse[] | null>>;
}
