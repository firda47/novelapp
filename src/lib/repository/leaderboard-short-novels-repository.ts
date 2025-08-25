import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { withCache } from "@/src/utils/withCache";
import { Session } from "next-auth";
import {
  LeaderboardShortNovelResponse,
  UpdateLeaderboardRequest,
} from "../dtos/leaderboard-short-novels-dto";
import { LeaderboardShortNovelsInterface } from "../interface/leaderboard-short-novels-interface";
import { MODE } from "../config/config";
import {
  getLeaderboardShortNovels,
  updateLeaderboardShortNovels,
} from "../services/server/leaderboard-short-novels-supabase-service";

export class RestLeaderboardShorNovelsRepository
  implements LeaderboardShortNovelsInterface
{
  updateLeaderboard(
    cookies: CookiesInstance,
    data: UpdateLeaderboardRequest,
    session: Session
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> {
    throw new Error("Method not implemented.");
  }
  async getLeaderboard(
    cookies: CookiesInstance
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> {
    throw new Error("Method not implemented.");
  }
}

export class SupabaseLeaderboardShortNovelsRepository
  implements LeaderboardShortNovelsInterface
{
  async getLeaderboard(
    cookies: CookiesInstance
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> {
    return withCache(
      () => getLeaderboardShortNovels(cookies),
      ["leaderboard_short_novels"],
      ["leaderboard_short_novels"]
    );

    // return await getLeaderboardShortNovels(cookies);
  }

  async updateLeaderboard(
    cookies: CookiesInstance,
    data: UpdateLeaderboardRequest,
    session: Session
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> {
    return updateLeaderboardShortNovels(cookies, data, session);
  }
}

export function newLeaderboardShortNovelsRepository(): LeaderboardShortNovelsInterface {
  if (MODE === "supabase")
    return new SupabaseLeaderboardShortNovelsRepository();
  return new RestLeaderboardShorNovelsRepository();
}
