import {
  CategorySelectedNovel,
  SelectedNovelResponse,
} from "@/src/lib/validations/selected-novel-validation";
import { SupabaseServerInstance } from "@/src/types";
import { PostgrestError } from "@supabase/supabase-js";

export interface SelectedNovelModules {
  addSelectedNovel(
    params: {
      source_novel_id: number;
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }>;

  bulkAddSelectedNovels(
    params: {
      source_novel_id: number;
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    }[],
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse[] | null;
    error: PostgrestError | null;
  }>;

  updateSelectedNovel(
    id: number,
    params: {
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }>;

  deleteSelectedNovel(
    id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ error: PostgrestError | null }>;

  findSelectedNovelById(
    id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }>;

  getSelectedNovels(
    params: {
      category?: CategorySelectedNovel;
      country_code?: string | null;
      page: number;
      limit: number;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse[] | null;
    error: PostgrestError | null;
  }>;
}

export class SelectedNovelModulesImpl implements SelectedNovelModules {
  async addSelectedNovel(
    params: {
      source_novel_id: number;
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: novel, error: novelError } = await (await supabase)
      .from("novels")
      .select("is_published_to_app, country_code")
      .eq("novel_id", params.source_novel_id)
      .single();
    if (novelError || !novel || !novel.is_published_to_app) {
      return {
        data: null,
        error: novelError,
      };
    }
    if (params.country_code && params.country_code !== novel.country_code) {
      return {
        data: null,
        error: {
          message: `Country code mismatch: provided ${params.country_code}, novel has ${novel.country_code}`,
          code: "COUNTRY_MISMATCH",
          details: "COUNTRY_MISMATCH",
          hint: "COUNTRY_MISMATCH",
          name: "COUNTRY_MISMATCH",
        },
      };
    }

    const insertData = {
      source_novel_id: params.source_novel_id,
      category_selected: params.category_selected,
      country_code: params.country_code || novel.country_code,
    };

    const { data, error } = (await (await supabase)
      .from("selected_novel")
      .insert(insertData)
      .select(
        "id, source_novel_id, category_selected, country_code, created_at, updated_at, novels(*)"
      )
      .single()) as { data: SelectedNovelResponse | null; error: null };
    return { data, error };
  }

  async bulkAddSelectedNovels(
    params: {
      source_novel_id: number;
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    }[],
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse[] | null;
    error: PostgrestError | null;
  }> {
    const novelIds = params.map((item) => item.source_novel_id);
    const { data: novels, error: novelError } = await (await supabase)
      .from("novels")
      .select("novel_id, is_published_to_app, country_code")
      .in("novel_id", novelIds);
    if (novelError) {
      return { data: null, error: novelError };
    }
    const validNovels = novels.filter((n) => n.is_published_to_app);
    const validData = params
      .filter((item) => {
        const novel = validNovels.find(
          (n) => n.novel_id === item.source_novel_id
        );
        return (
          novel &&
          (!item.country_code || item.country_code === novel.country_code)
        );
      })
      .map((item) => ({
        source_novel_id: item.source_novel_id,
        category_selected: item.category_selected,
        country_code:
          item.country_code ||
          validNovels.find((n) => n.novel_id === item.source_novel_id)!
            .country_code,
      }));
    if (validData.length === 0) {
      return {
        data: null,
        error: {
          message: "No valid published novels or country code mismatch",
          code: "INVALID_NOVELS",
          details: "INVALID_NOVELS",
          hint: "INVALID_NOVELS",
          name: "INVALID_NOVELS",
          cause: null,
        },
      };
    }

    const { data, error } = (await (await supabase)
      .from("selected_novel")
      .insert(validData)
      .select(
        "id, source_novel_id, category_selected, country_code, created_at, updated_at, novels(*)"
      )) as { data: SelectedNovelResponse[] | null; error: null };
    return { data, error };
  }

  async updateSelectedNovel(
    id: number,
    params: {
      category_selected: CategorySelectedNovel;
      country_code: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: selectedNovel, error: selectError } = await (await supabase)
      .from("selected_novel")
      .select("source_novel_id")
      .eq("id", id)
      .single();
    if (selectError || !selectedNovel) {
      return {
        data: null,
        error: selectError || {
          message: "Selected novel not found",
          code: "NOT_FOUND",
        },
      };
    }

    const { data: novel, error: novelError } = await (await supabase)
      .from("novels")
      .select("is_published_to_app, country_code")
      .eq("novel_id", selectedNovel.source_novel_id)
      .single();
    if (novelError || !novel || !novel.is_published_to_app) {
      return {
        data: null,
        error: novelError,
      };
    }
    if (params.country_code && params.country_code !== novel.country_code) {
      return {
        data: null,
        error: {
          message: `Country code mismatch: provided ${params.country_code}, novel has ${novel.country_code}`,
          code: "COUNTRY_MISMATCH",
          details: "COUNTRY_MISMATCH",
          hint: "COUNTRY_MISMATCH",
          name: "COUNTRY_MISMATCH",
          cause: "COUNTRY_MISMATCH",
        },
      };
    }

    const updateData = {
      category_selected: params.category_selected,
      country_code: params.country_code || novel.country_code,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = (await (await supabase)
      .from("selected_novel")
      .update(updateData)
      .eq("id", id)
      .select(
        "id, source_novel_id, category_selected, country_code, created_at, updated_at, novels(*)"
      )
      .single()) as { data: SelectedNovelResponse | null; error: null };
    return { data, error };
  }

  async deleteSelectedNovel(
    id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ error: PostgrestError | null }> {
    const { error } = await (await supabase)
      .from("selected_novel")
      .delete()
      .eq("id", id);
    return { error };
  }

  async findSelectedNovelById(
    id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = (await (await supabase)
      .from("selected_novel")
      .select(
        "id, source_novel_id, category_selected, country_code, created_at, updated_at, novels(*)"
      )
      .eq("id", id)
      .single()) as { data: SelectedNovelResponse | null; error: null };
    return { data, error };
  }

  async getSelectedNovels(
    params: {
      category?: CategorySelectedNovel;
      country_code?: string | null;
      page: number;
      limit: number;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SelectedNovelResponse[] | null;
    error: PostgrestError | null;
  }> {
    let query = (await supabase)
      .from("selected_novel")
      .select(
        `
    id,
    source_novel_id,
    category_selected,
    country_code,
    created_at,
    updated_at,
    novels (
      *,
      novel_genres!left (
        genres (
          genre_id,
          name,
          gender,
          country_code
        )
      )
    )
  `
      )
      .range((params.page - 1) * params.limit, params.page * params.limit - 1);

    if (params.category) {
      query = query.eq("category_selected", params.category);
    }
    if (params.country_code !== undefined) {
      if (params.country_code === null) {
        query = query.is("country_code", null);
      } else {
        query = query.eq("country_code", params.country_code);
      }
    }

    const { data, error } = (await query) as {
      data: SelectedNovelResponse[] | null;
      error: null | PostgrestError;
    };
    return { data, error };
  }
}

export function newSelectedNovelModules(): SelectedNovelModules {
  return new SelectedNovelModulesImpl();
}
