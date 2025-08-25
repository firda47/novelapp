import { LeaderboardShortNovelResponse } from "@/src/lib/dtos/leaderboard-short-novels-dto";
import { SupabaseServerInstance } from "@/src/types";
import { PostgrestError } from "@supabase/supabase-js";

export interface LeaderboardShortNovelsModules {
  getLeaderboard(supabase: SupabaseServerInstance): Promise<{
    data: LeaderboardShortNovelResponse[] | null;
    error: PostgrestError | null;
  }>;

  upsertLeaderboard(
    entries: Array<{
      source_novel_id: number;
      source_user_id: number;
      rank: number;
      updated_by_id: number;
    }>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: LeaderboardShortNovelResponse[] | null;
    error: PostgrestError | null;
  }>;

  findNovelById(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: {
      novel_id: number;
      is_short: boolean;
      source_creator_id: number;
      title: string;
      cover?: string;
      pen_name: string;
    } | null;
    error: PostgrestError | null;
  }>;
}

class LeaderboardShortNovelsModulesImpl
  implements LeaderboardShortNovelsModules
{
  async getLeaderboard(supabase: SupabaseServerInstance): Promise<{
    data: LeaderboardShortNovelResponse[] | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (
      await supabase
    )
      .from("leaderboard_short_novels")
      .select(
        `
        leaderboard_id,
        source_novel_id,
        source_user_id,
        rank,
        updated_by_id,
        updated_at,        
        created_at,
        novels:novels(title, cover, source_creator_id, pen_name, cover, description, status, gender_target, total_chapters, total_words)
      `
      )
      .order("rank", { ascending: true })
      .limit(10);

    if (error || !data) {
      return { data: null, error };
    }

    const response: LeaderboardShortNovelResponse[] = data.map((item: any) => ({
      leaderboard_id: item.id,
      source_novel_id: item.source_novel_id,
      source_user_id: item.source_user_id,
      rank: item.rank,
      updated_by_id: item.updated_by_id,
      updated_at: item.updated_at,
      created_at: item.created_at,
      novel_title: item.novels.title,
      novel_cover: item.novels.cover,
      novel_pen_name: item.novels.pen_name,
      novel_description: item.novels.description,
      novel_status: item.novels.status,
      novel_gender_target: item.novels.gender_target,
      novel_total_chapters: item.novels.total_chapters,
      novel_total_words: item.novels.total_words,
    }));

    return { data: response, error: null };
  }

  async upsertLeaderboard(
    entries: Array<{
      source_novel_id: number;
      source_user_id: number;
      rank: number;
      updated_by_id: number;
    }>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: LeaderboardShortNovelResponse[] | null;
    error: PostgrestError | null;
  }> {
    // Step 1: Kosongkan dulu rank agar tidak melanggar unique constraint
    const resetResult = await (
      await supabase
    )
      .from("leaderboard_short_novels")
      .update({ rank: null })
      .in(
        "source_novel_id",
        entries.map((e) => e.source_novel_id)
      );

    if (resetResult.error) {
      return { data: null, error: resetResult.error };
    }

    // Step 2: Upsert dengan rank baru
    const { data, error } = await (await supabase)
      .from("leaderboard_short_novels")
      .upsert(
        entries.map((entry) => ({
          ...entry,
          updated_at: new Date().toISOString(),
        })),
        { onConflict: "source_novel_id" }
      ).select(`
        leaderboard_id,
        source_novel_id,
        source_user_id,
        rank,
        updated_by_id,
        updated_at,
        created_at,
        novels:novels(title, cover, source_creator_id, pen_name, cover, description, status, gender_target, total_chapters, total_words)
      `);

    if (error || !data) {
      return { data: null, error };
    }

    const response: LeaderboardShortNovelResponse[] = data.map((item: any) => ({
      leaderboard_id: item.leaderboard_id,
      source_novel_id: item.source_novel_id,
      source_user_id: item.source_user_id,
      rank: item.rank,
      updated_by_id: item.updated_by_id,
      updated_at: item.updated_at,
      created_at: item.created_at,
      novel_title: item.novels.title,
      novel_cover: item.novels.cover,
      novel_pen_name: item.novels.pen_name,
      novel_description: item.novels.description,
      novel_status: item.novels.status,
      novel_gender_target: item.novels.gender_target,
      novel_total_chapters: item.novels.total_chapters,
      novel_total_words: item.novels.total_words,
    }));

    return { data: response, error: null };
  }

  async findNovelById(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: {
      novel_id: number;
      is_short: boolean;
      source_creator_id: number;
      title: string;
      cover?: string;
      pen_name: string;
    } | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novels")
      .select("novel_id, is_short, source_creator_id, title, cover, pen_name")
      .eq("novel_id", novel_id)
      .single();
    return { data, error };
  }
}

export function newLeaderboardShortNovelsModules(): LeaderboardShortNovelsModules {
  return new LeaderboardShortNovelsModulesImpl();
}
