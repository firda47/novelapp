import { PostgrestError, SupabaseClient } from "@supabase/supabase-js";
import {
  ChapterCoin,
  ChapterDetail,
  ChapterLastReadedResponse,
  ChapterResponse,
  CommentDetailResponse,
  Filter,
  GenreResponse,
  MainGenres,
  NovelDetailResponse,
  NovelSummary,
  PublishScheduleSummary,
  SubmissionHistoryResponse,
  SubmissionResponse,
  UnpublishHistoryResponse,
  UnpublishNovelResponse,
  UnpublishReviewDetail,
} from "../../../dtos/novel-dto";
import { SupabaseServerInstance } from "@/src/types";
import { TeamMemberResponse } from "../../../dtos/teams-dto";
import { NovelModules } from "../../../interface/novel-interface";
import { SubmissionStatus } from "@/src/types/novel";
import { NotificationRequest } from "../../../dtos/notification-dto";

class NovelModulesImpl implements NovelModules {
  async findChaptersIDByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterDetail[] | null; error: PostgrestError | null }> {
    const { data, error } = await (
      await supabase
    ).rpc("get_chapter_metadatas_with_drafts", { novel_id });

    // console.log("🚀 ~ NovelModulesImpl ~ error:", error);
    if (error || !data) {
      return { data: null, error };
    }
    return {
      data: data.map((c: any) => {
        return { ...c, chapter_title: c.title };
      }),
      error,
    };
  }
  async updateChapterNumbersOrdered(
    chapterMetadata: Array<{ chapter_id: number }>,
    chapterIdMap: Map<number, number>,
    novelId: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    error: PostgrestError | null;
  }> {
    // Step 1: Kosongkan semua chapter_number terlebih dahulu untuk novel ini
    const allChapterIds = chapterMetadata.map(
      (ch) => chapterIdMap.get(ch.chapter_id) ?? ch.chapter_id
    );

    const { error: clearError } = await (await supabase)
      .from("chapters")
      .update({ chapter_number: null })
      .in("chapter_id", allChapterIds);

    if (clearError) {
      return {
        error: clearError,
      };
    }

    // Step 2: Assign ulang chapter_number secara urut
    let chapterNumber = 1;
    for (const chapter of chapterMetadata) {
      const finalChapterId =
        chapterIdMap.get(chapter.chapter_id) ?? chapter.chapter_id;

      const { error: updateError } = await (
        await supabase
      )
        .from("chapters")
        .update({
          chapter_number: chapterNumber++,
          updated_at: new Date().toISOString(),
        })
        .eq("chapter_id", finalChapterId);

      if (updateError) {
        return { error: updateError };
      }
    }
    return { error: null };
  }

  async findChaptersByIds(
    novelId: number,
    chapterIds: number[],
    supabase: SupabaseServerInstance
  ) {
    return await (await supabase)
      .from("chapters")
      .select("chapter_id, source_novel_id, is_published")
      .eq("source_novel_id", novelId)
      .in("chapter_id", chapterIds);
  }

  async updateChapters(
    chapterIds: number[],
    updates: { is_published: boolean; updated_at: string },
    supabase: SupabaseServerInstance
  ) {
    return await (await supabase)
      .from("chapters")
      .update(updates)
      .in("chapter_id", chapterIds);
  }
  async findNovelByIDWithGenres(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelDetailResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novels")
      .select(
        "*, novel_genres!inner(source_genre_id, genres(genre_id, name, gender, country_code))"
      )
      .eq("novel_id", novel_id)
      .single();
    if (error || !data) {
      return { data: null, error };
    }

    const genres: GenreResponse[] =
      data.novel_genres?.map((ng: any) => ({
        genre_id: ng.genres.genre_id,
        name: ng.genres.name,
        gender: ng.genres.gender,
        country_code: ng.genres.country_code,
      })) || [];

    return {
      data: {
        ...data,
        total_views: data?.total_views || 0,
        total_purchases: data?.total_transactions || 0,
        genres,
      },
      error: null,
    };
  }
  async findGenres(
    supabase: SupabaseServerInstance
  ): Promise<{ data: GenreResponse[] | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase).from("genres").select("*");
    return { data, error };
  }

  async getGenresPaginated(
    supabase: SupabaseServerInstance,
    filters: {
      name?: string;
      gender?: "male" | "female" | "neutral";
      country_code?: string;
      sort_by?: "name" | "gender" | "country_code";
      sort_order?: "asc" | "desc";
      page: number;
      limit: number;
    }
  ): Promise<{
    data: GenreResponse[] | null;
    total: number;
    error: PostgrestError | null;
  }> {
    const { name, gender, country_code, sort_by, sort_order, page, limit } =
      filters;

    let query = (await supabase).from("genres").select("*", { count: "exact" }); // Untuk hitung total

    // Filters
    if (name) query = query.ilike("name", `%${name}%`);
    if (gender) query = query.eq("gender", gender);
    if (country_code) query = query.eq("country_code", country_code);

    // Sorting
    if (sort_by && sort_order) {
      query = query.order(sort_by, { ascending: sort_order === "asc" });
    }

    // Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, count, error } = await query;

    return { data, total: count ?? 0, error };
  }
  async getMainGenresPaginated(
    supabase: SupabaseServerInstance,
    filters: {
      name?: string;
      gender?: "male" | "female" | "neutral";
      country_code?: string;
      sort_by?: "name" | "gender" | "country_code";
      sort_order?: "asc" | "desc";
      page: number;
      limit: number;
    }
  ): Promise<{
    data: MainGenres[] | null;
    total: number;
    error: PostgrestError | null;
  }> {
    const { name, gender, country_code, sort_by, sort_order, page, limit } =
      filters;

    let query = (await supabase)
      .from("main_genres")
      .select("*", { count: "exact" });

    if (name) query = query.ilike("name", `%${name}%`);
    if (gender) query = query.eq("gender", gender);
    if (country_code) query = query.eq("country_code", country_code);
    if (sort_by && sort_order) {
      query = query.order(sort_by, { ascending: sort_order === "asc" });
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, count, error } = await query;

    return { data, total: count ?? 0, error };
  }

  async getMainGenres(
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres[] | null; error: PostgrestError | null }> {
    const resp = (await supabase).from("main_genres").select("*");
    const { data, error } = await resp;
    return { data, error };
  }

  async findChapterByIDAndNovelID(
    novel_id: number,
    chapter_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterResponse | null; error: PostgrestError | null }> {
    const execChapter = (await supabase)
      .from("chapters")
      .select("*")
      .eq("chapter_id", chapter_id)
      .eq("source_novel_id", novel_id)
      .single();

    const { data, error } = await execChapter;
    return { data, error };
  }

  async findNovelByID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelDetailResponse | null;
    error: PostgrestError | null;
  }> {
    const resp = (await supabase)
      .from("novels")
      .select("*")
      .eq("novel_id", novel_id)
      .single();
    const { data, error } = await resp;
    return { data, error };
  }

  async findTeamMember(
    team_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: TeamMemberResponse | null;
    error: PostgrestError | null;
  }> {
    const resp = (await supabase)
      .from("team_members")
      .select("*")
      .eq("source_team_id", team_id)
      .eq("source_user_id", user_id)
      .single();
    const { data, error } = await resp;
    return { data, error };
  }

  async findChaptersByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance,
    selectedFields?: string[]
  ): Promise<{ data: ChapterResponse[] | null; error: PostgrestError | null }> {
    const selectedFieldsStr =
      selectedFields?.filter((f) => !!f?.trim()).join(",") || "*";

    const resp = (await supabase)
      .from("chapters")
      .select(selectedFieldsStr)
      .eq("source_novel_id", novel_id)
      .order("created_at", { ascending: true });
    const { data, error } = (await resp) as {
      data: ChapterResponse[] | null;
      error: PostgrestError | null;
    };
    return { data, error };
  }

  async isExistingUpdateChapterTitle(
    novel_id: number,
    chapter_id: number,
    title: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { chapter_id: number }[] | null;
    error: PostgrestError | null;
  }> {
    const resp = (await supabase)
      .from("chapters")
      .select("chapter_id")
      .eq("source_novel_id", novel_id)
      .eq("title", title)
      .neq("chapter_id", chapter_id);
    const { data, error } = await resp;
    return { data, error };
  }

  async isExistingNewChapterTitle(
    novelId: number,
    title: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { chapter_id: number }[] | null;
    error: PostgrestError | null;
  }> {
    const resp = (await supabase)
      .from("chapters")
      .select("chapter_id")
      .eq("source_novel_id", novelId)
      .eq("title", title);
    const { data, error } = await resp;
    return { data, error };
  }

  async updateNovel(
    novel_id: number,
    updated: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const resp = (await supabase)
      .from("novels")
      .update(updated)
      .eq("novel_id", novel_id);
    const { data, error } = await resp;
    return { data, error };
  }
  async findChapterCoins(
    novel_id: number,
    is_creator: boolean,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { total_coins: number } | null;
    error: PostgrestError | null;
  }> {
    if (is_creator || !user_id) {
      const execCoins = (await supabase)
        .from("chapters")
        .select("coins")
        .eq("source_novel_id", novel_id)
        .eq("is_published", true)
        .gt("coins", 0);
      const { data, error } = await execCoins;
      if (error) {
        return { data: null, error };
      }
      const total_coins =
        data?.reduce((sum, chapter) => sum + (chapter.coins || 0), 0) || 0;
      return { data: { total_coins }, error: null };
    } else {
      const execCoins = (await supabase)
        .from("chapters")
        .select("chapter_id, coins")
        .eq("source_novel_id", novel_id)
        .eq("is_published", true)
        .gt("coins", 0);
      const { data: chapters, error: chapterError } = await execCoins;
      if (chapterError) {
        return { data: null, error: chapterError };
      }
      if (!chapters || chapters.length === 0) {
        return { data: { total_coins: 0 }, error: null };
      }

      const chapterIds = chapters.map((c) => c.chapter_id);
      const execUnlocked = (await supabase)
        .from("unlocked_chapters")
        .select("source_chapter_id")
        .eq("source_user_id", user_id)
        .eq("source_novel_id", novel_id)
        .in("source_chapter_id", chapterIds);
      const { data: unlocked, error: unlockError } = await execUnlocked;
      if (unlockError) {
        return { data: null, error: unlockError };
      }

      const unlockedMap = new Set(
        unlocked?.map((u) => u.source_chapter_id) || []
      );
      const total_coins =
        chapters?.reduce((sum, chapter) => {
          return !unlockedMap.has(chapter.chapter_id)
            ? sum + (chapter.coins || 0)
            : sum;
        }, 0) || 0;
      return { data: { total_coins }, error: null };
    }
  }

  async findNovelComments(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: CommentDetailResponse[] | null;
    error: PostgrestError | null;
  }> {
    const execComments = (await supabase)
      .from("comments")
      .select(
        `
        comment_id,
        comment_text,
        rating,
        created_at,
        updated_at,
        likes_count,
        comment_count,
        source_user_id,
        user_profiles!inner(user_id, display_name, photo_url),
        comment_likes(source_comment_id),
        comment_replies(source_comment_id)
      `
      )
      .eq("source_novel_id", novel_id)
      .order("created_at", { ascending: false })
      .limit(3);
    const { data, error } = await execComments;
    if (error) {
      return { data: null, error };
    }
    const comments: CommentDetailResponse[] =
      data?.map((c) => ({
        comment_id: c.comment_id,
        comment_text: c.comment_text,
        rating: c.rating,
        created_at: c.created_at,
        updated_at: c.updated_at,
        likes_count: c.comment_likes?.length || 0,
        comment_count: c.comment_replies?.length || 0,
        user: {
          // @ts-ignore
          user_id: c.user_profiles?.user_id,
          // @ts-ignore
          display_name: c.user_profiles?.display_name,
          // @ts-ignore
          photo_url: c.user_profiles?.photo_url,
        },
      })) || [];

    return { data: comments, error: null };
  }

  async userHasCommentedNovel(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: boolean; error: PostgrestError | null }> {
    const execHasCommented = (await supabase)
      .from("comments")
      .select("comment_id", { count: "exact" })
      .eq("source_novel_id", novel_id)
      .eq("source_user_id", user_id)
      .limit(1);
    const { count, error } = await execHasCommented;
    if (error) {
      return { data: false, error };
    }
    return { data: count ? count > 0 : false, error: null };
  }

  async findLastReading(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: ChapterLastReadedResponse | null;
    error: PostgrestError | null;
  }> {
    // Supabase tidak mendukung ROW_NUMBER langsung, jadi kita gunakan query dengan subquery
    const execLastReading = (await supabase)
      .rpc("get_last_read_chapter", {
        p_novel_id: novel_id,
        p_user_id: user_id,
      })
      .single();
    const {
      data,
      error,
    }: {
      data: any | null;
      error: PostgrestError | null;
    } = await execLastReading;
    return { data, error };
  }

  async upsertNovelHistoryViewed(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpsert = (await supabase).from("novel_history_viewed").upsert(
      {
        source_user_id: user_id,
        source_novel_id: novel_id,
        viewed_at: new Date().toISOString(),
      },
      { onConflict: "source_user_id,source_novel_id" }
    );
    const { data, error } = await execUpsert;
    return { data: null, error };
  }

  async findNovelsDynamic(
    fields: string[],
    filters: Filter[],
    sort_by: string,
    scope: string,

    user_id: number,
    supabase: SupabaseServerInstance,
    page: number,
    limit: number
  ): Promise<{
    data: { novels: NovelDetailResponse[]; total: number } | null;
    error: PostgrestError | null;
  }> {
    try {
      const hasGenres = fields.includes("genres");
      const selectFields = fields.filter((f) => f !== "genres").join(",");

      let selectQuery = `*,${selectFields}`;
      if (hasGenres) {
        selectQuery +=
          ",novel_genres!left(source_genre_id,genres(genre_id,name,gender,country_code))";
      }
      // console.log("🚀 ~ NovelModulesImpl ~ selectQuery:", selectQuery);

      let query = (await supabase)
        .from("novels")
        .select(selectQuery, { count: "exact" });

      if (typeof page === "number" && typeof limit === "number") {
        query = query.range((page - 1) * limit, page * limit - 1);
      }
      // Scope
      if (scope === "is_self") {
        if (!user_id) {
          throw new Error("user_id is required for is_self scope");
        }
        const { data: teamMemberships, error: teamError } = await (
          await supabase
        )
          .from("team_members")
          .select("source_team_id")
          .eq("source_user_id", user_id);

        if (teamError) {
          return { data: null, error: teamError };
        }

        const teamIds = (teamMemberships || []).map((t) => t.source_team_id);

        // 2. Terapkan filter .or() secara manual
        if (teamIds.length > 0) {
          query = query.or(
            `source_creator_id.eq.${user_id},source_team_id.in.(${teamIds.join(",")})`
          );
        } else {
          query = query.eq("source_creator_id", user_id);
        }
      }

      // Filters
      for (const filter of filters) {
        const { field, op, value } = filter;
        switch (field) {
          case "bookmarks_count":
          case "rate_age":
          case "total_chapters":
          case "total_words":
          case "total_comments":
            switch (op) {
              case "equal":
                query = query.eq(field, value);
                break;
              case "gt":
                query = query.gt(field, value);
                break;
              case "gte":
                query = query.gte(field, value);
                break;
              case "lt":
                query = query.lt(field, value);
                break;
              case "lte":
                query = query.lte(field, value);
                break;
              default:
                throw new Error(`Invalid operator: ${op}`);
            }
            break;

          case "country_code":
            if (op !== "equal") {
              throw new Error("country_code only supports equal operator");
            }
            query = query.eq(field, value);
            break;
          case "genre_id":
            if (op === "equal") {
              query = query.filter("novel_genres.source_genre_id", "eq", value);
            } else if (op === "in") {
              if (!Array.isArray(value) || value.length === 0) {
                throw new Error(
                  "genre_id with 'in' operator requires a non-empty array"
                );
              }
              query = query.in("novel_genres.source_genre_id", value);
            } else {
              throw new Error("genre_id only supports equal or in operators");
            }
            break;
          case "title":
            if (op !== "equal") {
              throw new Error("title only supports equal operator");
            }
            query = query.ilike("title", `%${value}%`);
            break;
          case "publication_date":
            switch (op) {
              case "equal":
                query = query.eq(field, value);
                break;
              case "gt":
                query = query.gt(field, value);
                break;
              case "gte":
                query = query.gte(field, value);
                break;
              case "lt":
                query = query.lt(field, value);
                break;
              case "lte":
                query = query.lte(field, value);
                break;
              default:
                throw new Error(`Invalid operator: ${op}`);
            }
            break;
          case "submission_status":
            if (op !== "equal") {
              throw new Error("submission_status only supports equal operator");
            }
            const validStatuses = [
              "none",
              "submitted",
              "approved",
              "rejected",
              "pending_revision",
              "in_review",
            ];
            if (!validStatuses.includes(value)) {
              throw new Error(`Invalid submission_status value: ${value}`);
            }
            query = query.eq(field, value);
            break;
          case "is_published_to_app":
            if (op !== "equal") {
              throw new Error(
                "is_published_to_app only supports equal operator"
              );
            }
            if (typeof value !== "boolean") {
              throw new Error("is_published_to_app value must be a boolean");
            }
            query = query.eq(field, value);
            break;
          default:
            throw new Error(`Unsupported filter field: ${field}`);
        }
      }

      // Sorting
      // Penentuan urutan sorting berdasarkan sort_by
      let orderField = "updated_at";
      let ascending = false;

      switch (sort_by) {
        case "bookmarks_count_desc":
          orderField = "bookmarks_count";
          ascending = false;
          break;

        case "bookmarks_count":
          orderField = "bookmarks_count";
          ascending = true;
          break;

        case "total_comments_desc":
          orderField = "total_comments";
          ascending = false;
          break;

        case "total_comments":
          orderField = "total_comments";
          ascending = true;
          break;

        case "popularity_desc":
          // Supabase tidak mendukung expression langsung. Gunakan RPC jika perlu.
          // Misalnya: popularity = bookmarks_count + total_views + total_comments
          orderField = "bookmarks_count"; // fallback
          ascending = false;
          break;

        default:
          if (sort_by?.endsWith("_desc")) {
            orderField = sort_by.replace("_desc", "");
            ascending = false;
          } else if (sort_by) {
            orderField = sort_by;
            ascending = true;
          }
          break;
      }

      // Tambahkan sorting utama
      query = query.order(orderField, { ascending, nullsFirst: false });

      // Tambahkan secondary sorting berdasarkan updated_at agar hasil lebih konsisten
      if (orderField !== "updated_at") {
        query = query.order("updated_at", {
          ascending: false,
          nullsFirst: false,
        });
      }

      // console.log("🚀 ~ NovelModulesImpl ~ query:", query);

      const { data, error, count } = await query;
      if (error) {
        return { data: null, error };
      }

      const novels: NovelDetailResponse[] = [];
      const novelMap = new Map<number, NovelDetailResponse>();
      for (const row of (data as any[]) || []) {
        const novelId = row.novel_id;
        if (!novelMap.has(novelId)) {
          const novel: NovelDetailResponse | any = {};
          for (const field of fields) {
            switch (field) {
              case "novel_id":
                novel.novel_id = row.novel_id;
                break;
              case "title":
                novel.title = row.title;
                break;
              case "cover":
                novel.cover = row.cover;
                break;
              case "description":
                novel.description = row.description;
                break;
              case "created_at":
                novel.created_at = row.created_at;
                break;
              case "status":
                novel.status = row.status;
                break;
              case "audio_synopsis":
                novel.audio_synopsis = row.audio_synopsis;
                break;
              case "source_creator_id":
                novel.source_creator_id = row.source_creator_id;
                break;
              case "last_updated":
                novel.last_updated = row.last_updated;
                break;
              case "rate_age":
                novel.rate_age = row.rate_age;
                break;
              case "gender":
                novel.gender = row.gender;
                break;
              case "country_code":
                novel.country_code = row.country_code;
                break;
              case "pen_name":
                novel.pen_name = row.pen_name;
                break;
              case "is_collaborative":
                novel.is_collaborative = row.is_collaborative;
                break;
              case "submission_status":
                novel.submission_status = row.submission_status;
                break;
              case "is_published_to_app":
                novel.is_published_to_app = row.is_published_to_app;
                break;
              case "publication_date":
                novel.publication_date = row.publication_date;
                break;
              case "total_chapters":
                novel.total_chapters = row.total_chapters;
                break;
              case "total_words":
                novel.total_words = row.total_words;
                break;
              case "total_comments":
                novel.total_comments = row.total_comments;
                break;
              case "bookmarks_count":
                novel.bookmarks_count = row.bookmarks_count;
                break;
              case "updated_at":
                novel.updated_at = row.updated_at;
                break;

              case "genres":
                novel.genres =
                  row.novel_genres?.map((ng: any) => ({
                    genre_id: ng.genres.genre_id,
                    name: ng.genres.name,
                    gender: ng.genres.gender,
                    country_code: ng.genres.country_code,
                  })) || [];
                break;
            }
          }
          novelMap.set(novelId, novel);
        } else if (hasGenres && row.novel_genres?.length) {
          const novel = novelMap.get(novelId)!;
          novel.genres = novel.genres || [];
          for (const ng of row.novel_genres) {
            novel.genres.push({
              genre_id: ng.genres.genre_id,
              name: ng.genres.name,
              gender: ng.genres.gender,
              country_code: ng.genres.country_code,
            });
          }
        }
      }

      for (const novel of novelMap.values()) {
        novels.push(novel);
      }

      return { data: { novels, total: count || 0 }, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } as PostgrestError };
    }
  }

  async searchNovels(
    title: string,
    /*************  ✨ Windsurf Command ⭐  *************/
    /**
     * Searches for novels based on various criteria.
     *
     * @param title - The title of the novel to search for.
     * @param fuzzy - Whether to use fuzzy search for the title.
     * @param fields - The fields to include in the search results.
     * @param filters - The filters to apply to the search.
     * @param sort_by - The field by which to sort the results.
     * @param scope - The scope of the search, e.g., "is_self" or "public".
     * @param page - The page number for pagination.
     * @param limit - The number of results per page.
     * @param user_id - The ID of the user making the request, null if not applicable.
     * @param supabase - The Supabase instance to use for the query.
     *
     * @returns A promise that resolves to an object containing the search results
     * and any error that occurred.
     */

    /*******  c6af3a4c-f5ad-4f4f-9514-36ce2765fb10  *******/ fuzzy: boolean,
    fields: string[],
    filters: Filter[],
    sort_by: string,
    scope: string,
    page: number,
    limit: number,
    user_id: number | null,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { novels: NovelDetailResponse[]; total: number } | null;
    error: PostgrestError | null;
  }> {
    try {
      const hasGenres = fields.includes("genres");
      const selectFields = fields
        .filter((f) => f !== "genres")

        .join(",");

      let selectQuery = `*,${selectFields}`;
      if (hasGenres) {
        selectQuery +=
          ",novel_genres!left(source_genre_id,genres(genre_id,name,gender,country_code))";
      }

      let query = (await supabase)
        .from("novels")
        .select(selectQuery, { count: "exact" })
        .range((page - 1) * limit, page * limit - 1);

      // Title search
      if (title) {
        if (fuzzy) {
          query = query.textSearch("title", title, { type: "websearch" });
        } else {
          query = query.ilike("title", `%${title.replace(/%/g, "\\%")}%`);
        }
      }

      // Scope
      if (scope === "is_self") {
        if (!user_id) {
          throw new Error("user_id is required for is_self scope");
        }
        const { data: teamMemberships, error: teamError } = await (
          await supabase
        )
          .from("team_members")
          .select("source_team_id")
          .eq("source_user_id", user_id);

        if (teamError) {
          return { data: null, error: teamError };
        }

        const teamIds = (teamMemberships || []).map((t) => t.source_team_id);

        // 2. Terapkan filter .or() secara manual
        if (teamIds.length > 0) {
          query = query.or(
            `source_creator_id.eq.${user_id},source_team_id.in.(${teamIds.join(",")})`
          );
        } else {
          query = query.eq("source_creator_id", user_id);
        }
      }

      // else if (scope === "public") {
      //   query = query.eq("is_published_to_app", true);
      // }

      // Filters
      for (const filter of filters) {
        const { field, op, value } = filter;
        switch (field) {
          case "bookmarks_count":
          case "rate_age":
          case "total_chapters":
          case "total_words":
          case "total_comments":
            switch (op) {
              case "equal":
                query = query.eq(field, value);
                break;
              case "gt":
                query = query.gt(field, value);
                break;
              case "gte":
                query = query.gte(field, value);
                break;
              case "lt":
                query = query.lt(field, value);
                break;
              case "lte":
                query = query.lte(field, value);
                break;
            }
            break;

          case "country_code":
            if (op !== "equal") {
              throw new Error("country_code only supports equality operator");
            }
            query = query.eq(field, value);
            break;
          case "genre_id":
            if (op === "equal") {
              query = query.eq("novel_genres.source_genre_id", value);
            } else if (op === "in") {
              if (!Array.isArray(value) || value.length === 0) {
                throw new Error("genre_id with 'in' requires a non-empty list");
              }
              query = query.in("novel_genres.source_genre_id", value);
            } else {
              throw new Error("genre_id only supports equal or in operators");
            }
            break;
          case "submission_status":
            if (op !== "equal") {
              throw new Error(
                "submission_status only supports equality operator"
              );
            }
            const validStatuses = [
              "none",
              "submitted",
              "approved",
              "rejected",
              "pending_revision",
              "in_review",
            ];
            if (!validStatuses.includes(value)) {
              throw new Error(`Invalid submission_status value: ${value}`);
            }
            query = query.eq(field, value);
            break;
          case "is_published_to_app":
            if (op !== "equal") {
              throw new Error(
                "is_published_to_app only supports equality operator"
              );
            }
            if (typeof value !== "boolean") {
              throw new Error("is_published_to_app value must be boolean");
            }
            query = query.eq(field, value);
            break;
          case "is_short":
            if (op !== "equal") {
              throw new Error("is_short only supports equality operator");
            }
            if (typeof value !== "boolean") {
              throw new Error("is_short value must be boolean");
            }
            query = query.eq(field, value);
            break;

            throw new Error(`Unsupported field: ${field}`);
        }
      }

      // Sorting
      let orderField = "last_updated";
      let ascending = false;
      switch (sort_by) {
        case "bookmarks_count_desc":
          orderField = "bookmarks_count";
          break;
        case "total_views_desc":
          orderField = "total_views";
          break;
        case "total_comments_desc":
          orderField = "total_comments";
          break;
        case "popularity_desc":
          orderField = "bookmarks_count"; // Fallback
          break;
        case "bookmarks_count":
          orderField = "bookmarks_count";
          ascending = true;
          break;
        case "total_views":
          orderField = "total_views";
          ascending = true;
          break;
        case "total_comments":
          orderField = "total_comments";
          ascending = true;
          break;
        case "created_at":
          orderField = "created_at";
          ascending = false;
          break;
        case "created_at_desc":
          orderField = "created_at";
          ascending = true;
          break;
        default:
          orderField = sort_by.replace("_desc", "");
          ascending = !sort_by.endsWith("_desc");
      }
      query = query.order(orderField, { ascending, nullsFirst: false });
      query = query.order("last_updated", {
        ascending: false,
        nullsFirst: false,
      });

      const { data, error, count } = await query;
      if (error) {
        return { data: null, error };
      }

      const novels: NovelDetailResponse[] = [];
      const novelMap = new Map<number, NovelDetailResponse>();
      for (const row of (data as any) || []) {
        const novelId = row.novel_id;
        if (!novelMap.has(novelId)) {
          const novel: NovelDetailResponse | any = {};
          for (const field of fields) {
            switch (field) {
              case "novel_id":
                novel.novel_id = row.novel_id;
                break;
              case "title":
                novel.title = row.title;
                break;
              case "cover":
                novel.cover = row.cover;
                break;
              case "description":
                novel.description = row.description;
                break;
              case "created_at":
                novel.created_at = row.created_at;
                break;
              case "status":
                novel.status = row.status;
                break;
              case "audio_synopsis":
                novel.audio_synopsis = row.audio_synopsis;
                break;
              case "source_creator_id":
                novel.source_creator_id = row.source_creator_id;
                break;
              case "last_updated":
                novel.last_updated = row.last_updated;
                break;
              case "rate_age":
                novel.rate_age = row.rate_age;
                break;
              case "genres":
                novel.gender = row.gender;
                break;
              case "country_code":
                novel.country_code = row.country_code;
                break;
              case "pen_name":
                novel.pen_name = row.pen_name;
                break;
              case "is_collaborative":
                novel.is_collaborative = row.is_collaborative;
                break;
              case "submission_status":
                novel.submission_status = row.submission_status;
                break;
              case "is_published_to_app":
                novel.is_published_to_app = row.is_published_to_app;
                break;
              case "publication_date":
                novel.publication_date = row.publication_date;
                break;
              case "total_chapters":
                novel.total_chapters = row.total_chapters;
                break;
              case "total_words":
                novel.total_words = row.total_words;
                break;
              case "total_comments":
                novel.total_comments = row.total_comments;
                break;
              case "bookmarks_count":
                novel.bookmarks_count = row.bookmarks_count;
                break;

              case "genres":
                novel.genres =
                  row.novel_genres?.map((ng: any) => ({
                    genre_id: ng.genres.genre_id,
                    name: ng.genres.name,
                    gender: ng.genres.gender,
                    country_code: ng.genres.country_code,
                  })) || [];
                break;
            }
          }
          novelMap.set(novelId, novel);
        } else if (hasGenres && row.novel_genres?.length) {
          const novel = novelMap.get(novelId)!;
          novel.genres = novel.genres || [];
          for (const ng of row.novel_genres) {
            novel.genres.push({
              genre_id: ng.genres.genre_id,
              name: ng.genres.name,
              gender: ng.genres.gender,
              country_code: ng.genres.country_code,
            });
          }
        }
      }

      for (const novel of novelMap.values()) {
        novels.push(novel);
      }

      return { data: { novels, total: count || 0 }, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } as PostgrestError };
    }
  }

  async countGenresByNovelId(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }> {
    const execCount = (await supabase)
      .from("novel_genres")
      .select("source_genre_id", { count: "exact" })
      .eq("source_novel_id", novel_id);
    const { count, error } = await execCount;
    return { data: count || 0, error };
  }

  async countChaptersByNovelId(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }> {
    const execCount = (await supabase)
      .from("chapters")
      .select("chapter_id", { count: "exact" })
      .eq("source_novel_id", novel_id);
    const { count, error } = await execCount;
    return { data: count || 0, error };
  }

  async findActiveSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const execSubmission = (await supabase)
      .from("submissions")
      .select("submission_id, source_novel_id, submission_status")
      .eq("source_novel_id", novel_id)
      .in("submission_status", ["in_review"])
      .maybeSingle();
    const { data, error } = (await execSubmission) as {
      data: SubmissionResponse | null;
      error: PostgrestError;
    };
    return { data, error };
  }

  async findPreviousSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (await supabase)
      .from("submissions")
      .select("submission_id, source_novel_id, submission_status, submitted_at")
      .eq("source_novel_id", novel_id)
      .in("submission_status", ["rejected", "approved"])
      .order("submitted_at", { ascending: false })
      .limit(1)
      .maybeSingle()) as {
      data: SubmissionResponse | null;
      error: PostgrestError;
    };

    return { data, error };
  }
  async findLatestSubmisssion(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (await supabase)
      .from("submissions")
      .select(
        "submission_id, source_novel_id, submission_status, submitted_at, chapter_order, submission_notes"
      )
      .eq("source_novel_id", novel_id)
      .order("submitted_at", { ascending: false })
      .limit(1)
      .maybeSingle()) as {
      data: SubmissionResponse | null;
      error: PostgrestError;
    };

    return { data, error };
  }

  async findLatestRejectedSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const execSubmission = (await supabase)
      .from("submissions")
      .select("submission_id, source_novel_id, submission_status, submitted_at")
      .eq("source_novel_id", novel_id)
      .eq("submission_status", "rejected")
      .order("submitted_at", { ascending: false })
      .limit(1)
      .single();
    const { data, error } = (await execSubmission) as {
      data: SubmissionResponse | null;
      error: PostgrestError;
    };
    return { data, error };
  }

  async createSubmission(
    submission: {
      source_novel_id: number;
      submission_notes: string | null;
      submission_status: SubmissionStatus;
      source_submitted_by_id: number;
      source_parent_submission_id?: number;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (
      await supabase
    )
      .from("submissions")
      .insert({
        ...submission,
        submitted_at: new Date().toISOString(),
      })
      .select("submission_id, source_novel_id, submission_status")
      .single()) as { data: SubmissionResponse | null; error: PostgrestError };
    return { data, error };
  }

  async findUserByID(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: { role: string } | null; error: PostgrestError | null }> {
    const execUser = (await supabase)
      .from("user_profiles")
      .select("role")
      .eq("user_id", user_id)
      .single();
    const { data, error } = await execUser;
    return { data, error };
  }

  async findSubmissionById(
    submission_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (await supabase)
      .from("submissions")
      .select(
        "submission_id, source_novel_id, submission_status, chapter_order"
      )
      .eq("submission_id", submission_id)
      .single()) as { data: SubmissionResponse | null; error: PostgrestError };
    return { data, error };
  }

  async createReview(
    review: {
      source_submission_id: number;
      source_reviewer_id: number;
      status: string;
      notes: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { review_id: number } | null;
    error: PostgrestError | null;
  }> {
    const execCreate = (await supabase)
      .from("reviews")
      .insert({
        ...review,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select("review_id")
      .single();
    const { data, error } = await execCreate;
    return { data, error };
  }

  async updateSubmissionStatus(
    submission_id: number,
    status: string,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpdate = (await supabase)
      .from("submissions")
      .update({ submission_status: status })
      .eq("submission_id", submission_id);
    const { error } = await execUpdate;
    return { data: null, error };
  }

  async updateChapter(
    chapter_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpdate = (await supabase)
      .from("chapters")
      .update(updates)
      .eq("chapter_id", chapter_id);
    const { error } = await execUpdate;
    return { data: null, error };
  }

  async updateChapterSummary(
    novel_id: number,
    chapter_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const { error } = await (await supabase).from("chapter_summaries").upsert(
      {
        source_novel_id: novel_id, // ✅ WAJIB ADA di sini
        source_chapter_id: chapter_id,
        ...updates,
        last_updated: new Date().toISOString(),
      },
      {
        onConflict: "source_chapter_id",
      }
    );

    return { data: null, error };
  }

  async updateNovelSummary(
    novel_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execUpsert = (await supabase).from("novel_summaries").upsert(
      {
        source_novel_id: novel_id,
        ...updates,
        last_updated: new Date().toISOString(),
      },
      { onConflict: "source_novel_id" }
    );
    const { error } = await execUpsert;
    return { data: null, error };
  }

  async createNotification(
    notification: NotificationRequest,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }> {
    const execCreate = (await supabase).from("notifications").insert({
      ...notification,
      created_at: new Date().toISOString(),
    });
    const { error } = await execCreate;
    return { data: null, error };
  }

  async findTeamMembersByTeamID(
    team_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { source_user_id: number }[] | null;
    error: PostgrestError | null;
  }> {
    const execMembers = (await supabase)
      .from("team_members")
      .select("source_user_id")
      .eq("source_team_id", team_id);
    const { data, error } = await execMembers;
    return { data, error };
  }

  async findNovelSubmissions(
    novel_id: number,
    next_id: number | undefined,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionHistoryResponse[] | null;
    error: PostgrestError | null;
  }> {
    let query = (await supabase)
      .from("submissions")
      .select(
        "submission_id, source_novel_id, submission_notes, submission_status, submitted_at, reviews(review_id, status, notes, created_at)"
      )
      .eq("source_novel_id", novel_id);
    if (next_id) {
      query = query.gt("submission_id", next_id);
    }
    query = query.order("submission_id", { ascending: false }).limit(limit + 1);
    const { data, error } = await query;
    if (error) {
      return { data: null, error };
    }

    const submissions: SubmissionHistoryResponse[] = (data || []).map((s) => ({
      submission_id: s.submission_id,
      source_novel_id: s.source_novel_id,
      submission_notes: s.submission_notes,
      submission_status: s.submission_status,
      submitted_at: s.submitted_at,
      reviews:
        s.reviews?.map((r: any) => ({
          review_id: r.review_id,
          status: r.status,
          notes: r.notes,
          created_at: r.created_at,
        })) || [],
    }));

    return { data: submissions, error: null };
  }
  async findChaptersCoinByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterCoin[] | null; error: PostgrestError | null }> {
    const execChapters = (await supabase)
      .from("chapters")
      .select("chapter_id, coins")
      .eq("source_novel_id", novel_id)
      .order("created_at", { ascending: true });
    const { data, error } = await execChapters;
    return { data, error };
  }

  async findNovelSummaryByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelSummary | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_summaries")
      .select("*")
      .eq("source_novel_id", novel_id)
      .single();
    return { data, error };
  }

  async getActiveUnpublishRequest(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_requests")
      .select("*")
      .eq("source_novel_id", novel_id)
      .in("status", ["pending_unpublished", "approved_unpublished"])
      .single();
    return { data, error };
  }

  async getUnpublishRequestById(
    request_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_requests")
      .select("*")
      .eq("request_id", request_id)
      .single();
    return { data, error };
  }

  async getActiveUnpublishReviews(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }> {
    // TODO: VALIDASI MAKE RESOLVED AT
    const { data, error } = await (await supabase)
      .from("novel_unpublish_reviews")
      .select("*")
      .eq("source_novel_id", novel_id)
      .in("status", ["approved_unpublished"])
      .single();
    return { data, error };
  }
  async getLatestApprovedReviewByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_reviews")
      .select("*")
      .eq("source_novel_id", novel_id)
      .eq("status", "approved_unpublished")
      .order("created_at", { ascending: false })
      .limit(1)
      .single(); // karena 1 record saja

    return { data, error };
  }
  async createUnpublishRequest(
    request: UnpublishNovelResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_requests")
      .insert(request)
      .select("*")
      .single();
    return { data, error };
  }

  async createUnpublishReview(
    review: UnpublishReviewDetail,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_reviews")
      .insert(review)
      .select("*")
      .single();
    return { data, error };
  }

  async findChapterNotPublishedByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: ChapterDetail[] | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (await supabase)
      .from("chapters")
      .select("chapter_id")
      .eq("source_novel_id", novel_id)
      .neq("is_published", true)
      .limit(1)) as {
      data: ChapterDetail[] | null;
      error: PostgrestError | null;
    };

    return { data, error };
  }

  async updateUnpublishRequest(
    request_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: null;
    error: PostgrestError | null;
  }> {
    const { error } = await (await supabase)
      .from("novel_unpublish_requests")
      .update(updates)
      .eq("request_id", request_id);
    return { data: null, error };
  }

  async getUnpublishHistory(
    novel_id: number,
    next_id: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishHistoryResponse[] | null;
    error: PostgrestError | null;
  }> {
    let query = (await supabase)
      .from("novel_unpublish_requests")
      .select("*, reviews:novel_unpublish_reviews(*)")
      .eq("source_novel_id", novel_id);
    if (next_id > 0) {
      query = query.gt("request_id", next_id);
    }
    query = query.order("request_id", { ascending: true }).limit(limit);

    const { data, error } = await query;
    if (error || !data) {
      return { data: null, error };
    }

    const history: UnpublishHistoryResponse[] = data.map((req: any) => ({
      request_id: req.request_id,
      source_novel_id: req.source_novel_id,
      requested_by_id: req.requested_by_id,
      reason: req.reason,
      status: req.status,
      requested_at: req.requested_at,
      unpublish_expires_at: req.unpublish_expires_at,
      reviews: req.reviews.map((r: any) => ({
        review_id: r.review_id,
        status: r.status,
        comment: r.comment,
        created_at: r.created_at,
        reviewed_by_id: r.reviewed_by_id,
      })),
    }));

    return { data: history, error: null };
  }

  async getExpiredUnpublishRequests(supabase: SupabaseServerInstance): Promise<{
    data: UnpublishNovelResponse[] | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("novel_unpublish_requests")
      .select("*")
      .eq("status", "approved_unpublished")
      .lt("unpublish_expires_at", new Date().toISOString());
    return { data, error };
  }
  async getActiveScheduleSummaryByNovelId(
    supabase: SupabaseServerInstance,
    novel_id: number
  ): Promise<{
    data: PublishScheduleSummary | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("publish_schedule_summaries")
      .select("*")
      .eq("status", "active")
      .eq("source_novel_id", novel_id)
      .maybeSingle(); // Karena kamu hanya ingin 1 baris (single)

    return { data, error };
  }
}

export function newNovelModules(): NovelModules {
  return new NovelModulesImpl();
}
