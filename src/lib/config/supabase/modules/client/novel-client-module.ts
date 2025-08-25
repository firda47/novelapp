import { Filter, NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { PostgrestError, SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "../../client";

export async function searchNovelsClient(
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
  user_id: number | null
): Promise<{
  data: { novels: NovelDetailResponse[]; total: number } | null;
  error: PostgrestError | null;
}> {
  try {
    const supabase = createClient();
    const hasGenres = fields.includes("genres");
    const selectFields = fields
      .filter((f) => f !== "genres")

      .join(",");

    let selectQuery = `*,${selectFields}`;
    if (hasGenres) {
      selectQuery +=
        ",novel_genres!left(source_genre_id,genres(genre_id,name,gender,country_code))";
    }

    let query = supabase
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
      const { data: teamMemberships, error: teamError } = await supabase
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
    // console.log("🚀 ~ err:", err);
    return { data: null, error: { message: err.message } as PostgrestError };
  }
}
