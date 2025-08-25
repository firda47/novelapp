import { CookiesInstance } from "@/src/types";
import { APIResponse, mapSupabaseError } from "@/src/types/api";
import { Session } from "next-auth";
import { newNovelModules } from "../../config/supabase/modules/novels_module";
import { newSelectedNovelModules } from "../../config/supabase/modules/server/selected-novel-modules";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  AddSelectedNovelRequest,
  SelectedNovelResponse,
  AddSelectedNovelRequestSchema,
  BulkAddSelectedNovelRequest,
  BulkAddSelectedNovelRequestSchema,
  UpdateSelectedNovelRequest,
  UpdateSelectedNovelRequestSchema,
  GetSelectedNovelsRequest,
  GroupedSelectedNovelsResponse,
  GetSelectedNovelsRequestSchema,
  CategorySelectedNovel,
} from "../../validations/selected-novel-validation";
import { newUserModules } from "../../config/supabase/modules/users-module";

export const MISSING_SESSION: APIResponse<null> = {
  message: "Missing session",
  payload: { data: null, errors: [] },
  status: "error",
  status_code: 401,
};

export const UNAUTHORIZED: APIResponse<null> = {
  message: "Only admins can perform this action",
  payload: { data: null, errors: [{ message: "Unauthorized", field: "role" }] },
  status: "error",
  status_code: 403,
};

export async function addSelectedNovel(
  cookies: CookiesInstance,
  params: AddSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse | null>> {
  try {
    const result = AddSelectedNovelRequestSchema.safeParse(params);

    if (!result.success) throw new Error(result.error.message);

    const validatedData = result.data;
    const supabase = createClientWitoutCookies(cookies);
    const novelMod = newUserModules();
    const selectedNovelMod = newSelectedNovelModules();

    if (!session.user.user_id) return MISSING_SESSION;

    const { data: user, error: userError } = await novelMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return UNAUTHORIZED;
    }
    if (!validatedData.country_code) {
      return {
        message: "Country code is required",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 400,
      };
    }
    const { data, error } = await selectedNovelMod.addSelectedNovel(
      validatedData,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to add selected novel");
    }

    return {
      message: "Novel added to selected list successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to add selected novel");
  }
}

export async function bulkAddSelectedNovels(
  cookies: CookiesInstance,
  params: BulkAddSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse[] | null>> {
  try {
    const result = BulkAddSelectedNovelRequestSchema.safeParse(params);

    if (!result.success) throw new Error(result.error.message);

    const validatedData = result.data;
    const supabase = createClientWitoutCookies(cookies);
    const novelMod = newUserModules();
    const selectedNovelMod = newSelectedNovelModules();

    if (!session.user.user_id) return MISSING_SESSION;

    const { data: user, error: userError } = await novelMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return UNAUTHORIZED;
    }

    const { data, error } = await selectedNovelMod.bulkAddSelectedNovels(
      validatedData,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to bulk add selected novels");
    }

    return {
      message: "Novels added to selected list successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to bulk add selected novels");
  }
}

export async function updateSelectedNovel(
  cookies: CookiesInstance,
  id: number,
  params: UpdateSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse | null>> {
  try {
    const validatedData = UpdateSelectedNovelRequestSchema.parse(params);
    const supabase = createClientWitoutCookies(cookies);
    const novelMod = newUserModules();
    const selectedNovelMod = newSelectedNovelModules();

    if (!session.user.user_id) return MISSING_SESSION;

    const { data: user, error: userError } = await novelMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return UNAUTHORIZED;
    }

    const { data, error } = await selectedNovelMod.updateSelectedNovel(
      id,
      validatedData,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to update selected novel");
    }

    return {
      message: "Selected novel updated successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update selected novel");
  }
}

export async function deleteSelectedNovel(
  cookies: CookiesInstance,
  id: number,
  session: Session
): Promise<APIResponse<null>> {
  try {
    const supabase = createClientWitoutCookies(cookies);
    const novelMod = newUserModules();
    const selectedNovelMod = newSelectedNovelModules();

    if (!session.user.user_id) return MISSING_SESSION;

    const { data: user, error: userError } = await novelMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return UNAUTHORIZED;
    }

    const { error } = await selectedNovelMod.deleteSelectedNovel(id, supabase);
    if (error) {
      return mapSupabaseError(error, "Failed to delete selected novel");
    }

    return {
      message: "Selected novel deleted successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to delete selected novel");
  }
}

export async function getSelectedNovels(
  cookies: CookiesInstance,
  params: GetSelectedNovelsRequest,
  session: Session
): Promise<APIResponse<GroupedSelectedNovelsResponse | null>> {
  try {
    const validatedParams = GetSelectedNovelsRequestSchema.parse(params);
    const supabase = createClientWitoutCookies(cookies);
    const selectedNovelMod = newSelectedNovelModules();

    const { data, error } = await selectedNovelMod.getSelectedNovels(
      validatedParams,
      supabase
    );
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch selected novels");
    }
    if (data.length === 0)
      return {
        message: "No selected novels found",
        payload: { data: null, errors: [] },
        status: "success",
        status_code: 200,
      };
    const groupedRaw = data.reduce(
      (acc, item) => {
        const key = item.category_selected;
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
      },
      {} as Record<CategorySelectedNovel, SelectedNovelResponse[]>
    );

    const grouped: GroupedSelectedNovelsResponse = {
      library_recommendation: groupedRaw.library_recommendation ?? [],
      home_popular: groupedRaw.home_popular ?? [],
      home_recommendation: groupedRaw.home_recommendation ?? [],
    };

    return {
      message: "Selected novels fetched successfully",
      payload: { data: grouped, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch selected novels");
  }
}
