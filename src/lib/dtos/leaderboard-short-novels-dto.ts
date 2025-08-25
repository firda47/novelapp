import { NovelDetailResponse } from "./novel-dto";

export interface UpdateLeaderboardRequestItem {
  source_novel_id: number;
  source_user_id: number;
  rank: number;
}

export type UpdateLeaderboardRequest = {
  leaderboards: Array<UpdateLeaderboardRequestItem>;
  notified: boolean;
};

// Interfaces untuk Response
export interface LeaderboardShortNovelResponse {
  leaderboard_id?: number;
  source_novel_id: number;
  source_user_id: number;
  rank: number;
  updated_by_id: number;
  updated_at: string;
  created_at: string;
  novel_title: string;
  novel_cover?: string;
  novel_pen_name: string;
  novel_description: string;
  novel_status: NovelDetailResponse["status"];
  novel_gender_target: string;
  novel_total_chapters: number;
  novel_total_words: number;
}
