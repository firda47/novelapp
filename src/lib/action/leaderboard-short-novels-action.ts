"use server";

import { Session } from "next-auth";
import { cookies } from "next/headers";
import { UpdateLeaderboardRequest } from "../dtos/leaderboard-short-novels-dto";
import { newLeaderboardShortNovelsRepository } from "../repository/leaderboard-short-novels-repository";

export async function getLeaderboardShortNovelsAction() {
  const repo = newLeaderboardShortNovelsRepository();
  return await repo.getLeaderboard(cookies());
}

export async function updateLeaderboardShortNovelsAction(
  data: UpdateLeaderboardRequest,
  session: Session
) {
  // console.log("🚀 ~ data:", data);
  const repo = newLeaderboardShortNovelsRepository();
  return await repo.updateLeaderboard(cookies(), data, session);
}
