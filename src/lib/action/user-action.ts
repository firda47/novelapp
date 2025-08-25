"use server";
import { cookies } from "next/headers";
import { newUserRepository } from "../repository/user-repository";
import { Session } from "next-auth";
import {
  StatisticsRequest,
  UpdateUserRequest,
  UpdateUserRoleRequest,
  UserSettingsRequest,
} from "../dtos/user-dto";

export async function updateUserAction(
  data: UpdateUserRequest,
  session: Session,
  device_id: string
) {
  const repo = newUserRepository();
  return repo.updateUser(cookies(), session, data, device_id);
}

export async function updateUserSettingsAction(
  data: UserSettingsRequest,
  session: Session
) {
  const repo = newUserRepository();
  return repo.updateUserSettings(cookies(), session, data);
}
export async function getPortfolioAction(
  session: Session,
  userId: number,
  viewerId: number
) {
  const repo = newUserRepository();
  return repo.getPortfolio(cookies(), session, userId, viewerId);
}
export async function updateUserRolesAction(
  data: UpdateUserRoleRequest,
  session: Session
) {
  const repo = newUserRepository();
  return repo.updateUserRoles(cookies(), session, data);
}

export async function getTotalStatisticsAction(
  session: Session,
  req: StatisticsRequest
) {
  const repo = newUserRepository();
  return repo.getTotalStatistics(cookies(), session, req);
}

export async function getNovelStatisticsAction(
  session: Session,
  req: StatisticsRequest
) {
  const repo = newUserRepository();
  return repo.getNovelStatistics(cookies(), session, req);
}

export async function getTrendsAction(
  session: Session,
  req: StatisticsRequest
) {
  const repo = newUserRepository();
  return repo.getTrends(cookies(), session, req);
}
