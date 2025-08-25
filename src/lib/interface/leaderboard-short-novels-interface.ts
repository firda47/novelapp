import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
import {
  LeaderboardShortNovelResponse,
  UpdateLeaderboardRequest,
} from "../dtos/leaderboard-short-novels-dto";

export interface LeaderboardShortNovelsInterface {
  getLeaderboard(
    cookies: CookiesInstance
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>>;

  updateLeaderboard(
    cookies: CookiesInstance,
    data: UpdateLeaderboardRequest,
    session: Session
  ): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>>;
}
