import { getServerSession, Session } from "next-auth";
import {
  GetNovelsRequest,
  NovelDetailResponse,
  GetGenresRequest,
  GenreResponse,
  UpdateNovelRequest,
  CreateNovelRequest,
  CreateNovelResponse,
  UpdateNovelResponse,
  CreateChapterRequest,
  UpdateChapterRequest,
  ChapterResponse,
  ChapterListRequest,
  ChapterDetail,
  ChapterLastReadedResponse,
  CommentDetailResponse,
  SearchNovelRequest,
  SubmitNovelRequest,
  SubmissionResponse,
  ReSubmitNovelRequest,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
  SubmissionHistoryResponse,
  ReSubmitNovelResponse,
  SubmitNovelResponse,
  ApproveUnpublishRequest,
  GetUnpublishHistoryRequest,
  RepublishNovelRequest,
  UnpublishHistoryResponse,
  UnpublishNovelRequest,
  UnpublishNovelResponse,
  UnpublishReviewDetail,
  MainGenres,
  GetGenresPaginatedRequest,
  GetMainGenresPaginatedRequest,
  DraftHistoryResponse,
  PublishScheduleSummary,
} from "../../dtos/novel-dto";
import {
  GetNovelsRequestSchema,
  GetGenresRequestSchema,
  UpdateNovelRequestSchema,
  CreateNovelRequestSchema,
  DeleteNovelRequestSchema,
  CreateChapterRequestSchema,
  UpdateChapterRequestSchema,
  ChapterListRequestSchema,
  SearchNovelsRequestSchema,
  SubmitNovelRequestSchema,
  ReSubmitNovelRequestSchema,
  ReviewSubmissionRequestSchema,
  ApproveUnpublishRequestSchema,
  GetUnpublishHistoryRequestSchema,
  RepublishNovelRequestSchema,
  UnpublishNovelRequestSchema,
  GetGenresPaginatedRequestSchema,
  GetMainGenresRequestSchema,
  ChapterUnpublishRequestSchema,
} from "../../validations/novel-validation";
import { createClientWitoutCookies } from "../../config/supabase/server";
import { cookies } from "next/headers";
import {
  APIResponse,
  CursorPagination,
  IPagination,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import Constant from "@/src/constants";
// import {
//   findChaptersByNovelID,
//   findChaptersByNovelIDWithPagination,
//   findNovelByID,
//   findTeamMember,
//   isExistingUpdateChapterTitle,
//   isExistingNewChapterTitle,
// } from "../config/supabase/modules";
import { error } from "console";
import { revalidateTag } from "next/cache";
import {
  convertEditorJSToPlainText,
  convertToEditorJS,
  normalizeTextPreserveLeadingSpaces,
  parserHeader,
  validateContentType,
} from "@/src/utils/editor-js";
import { CookiesInstance, Platform, SupabaseServerInstance } from "@/src/types";
import { newNovelModules } from "../../config/supabase/modules/novels_module";
import { NovelModules } from "../../interface/novel-interface";
import { SubmissionStatus } from "@/src/types/novel";
import { z } from "zod";

export const getGenres = async (
  ck: ReturnType<typeof cookies>,
  data: GetGenresRequest,
  session: Session
): Promise<APIResponse<GenreResponse[] | null>> => {
  const supabase = createClientWitoutCookies(ck);
  const mod = newNovelModules();
  // Validasi input
  const validatedData = GetGenresRequestSchema.parse(data);
  if (!validatedData) {
    return {
      message: "Something went wrong",
      payload: {
        data: null,
        errors: [
          {
            message: "Something went wrong",
            field: "Error validation Valied",
          },
        ],
      },
      status: "error",
      status_code: 401,
    };
  }

  const { data: payload, error } = await mod.findGenres(supabase);
  if (error) {
    return {
      message: "Failed to fetch genres",
      payload: {
        data: null,
        errors: [
          {
            message: "Failed to fetch genres",
            field: error.message,
          },
        ],
      },
      status: "error",
      status_code: 500,
    };
  }

  return {
    message: "Succes Test",
    payload: {
      data: payload as GenreResponse[],
      errors: [],
    },
    status: "success",
    status_code: 200,
  };
};
export const getMainGenresPaginated = async (
  ck: ReturnType<typeof cookies>,
  data: GetMainGenresPaginatedRequest,
  session: Session
): Promise<APIResponse<MainGenres[] | null>> => {
  const supabase = createClientWitoutCookies(ck);
  const mod = newNovelModules();

  const validated = GetMainGenresRequestSchema.safeParse(data);
  if (!validated.success) {
    return {
      message: "Validation failed",
      payload: {
        data: null,
        errors: validated.error.errors.map((err) => ({
          message: err.message,
          field: err.path.join("."),
        })),
      },
      status: "error",
      status_code: 400,
    };
  }

  const { page, limit, ...filters } = validated.data;

  const {
    data: mainGenres,
    total,
    error,
  } = await mod.getMainGenresPaginated(supabase, {
    ...filters,
    page,
    limit,
  });

  if (error) {
    return {
      message: "Failed to fetch main genres",
      payload: {
        data: null,
        errors: [
          {
            message: error.message,
            field: "supabase",
          },
        ],
      },
      status: "error",
      status_code: 500,
    };
  }

  const totalPages = Math.ceil(total / limit);
  const nextPage = page < totalPages ? page + 1 : null;

  const pagination: IPagination = {
    has_next_page: page < totalPages,
    next_page: nextPage ?? undefined,
    current_page: page,
    total_pages: totalPages,
    total_items: total,
  };

  return {
    message: "Main genres fetched successfully",
    payload: {
      data: mainGenres,
      errors: [],
      pagination,
    },
    status: "success",
    status_code: 200,
  };
};

export const getGenresPaginated = async (
  ck: ReturnType<typeof cookies>,
  data: GetGenresPaginatedRequest,
  session: Session
): Promise<APIResponse<GenreResponse[] | null>> => {
  const supabase = createClientWitoutCookies(ck);
  const mod = newNovelModules();

  const validated = GetGenresPaginatedRequestSchema.safeParse(data);
  if (!validated.success) {
    return {
      message: "Validation error",
      payload: {
        data: null,
        errors: validated.error.errors.map((err) => ({
          message: err.message,
          field: err.path.join("."),
        })),
      },
      status: "error",
      status_code: 400,
    };
  }

  const { page, limit, ...filters } = validated.data;
  const {
    data: genres,
    total,
    error,
  } = await mod.getGenresPaginated(supabase, {
    ...filters,
    page,
    limit,
  });

  if (error) {
    return {
      message: "Failed to fetch genres",
      payload: {
        data: null,
        errors: [
          {
            message: error.message,
            field: "supabase",
          },
        ],
      },
      status: "error",
      status_code: 500,
    };
  }

  const totalPages = Math.ceil(total / limit);
  const nextPage = page < totalPages ? page + 1 : null;

  const pagination: IPagination = {
    has_next_page: page < totalPages,
    next_page: nextPage ?? undefined,
    current_page: page,
    total_pages: totalPages,
    total_items: total,
  };

  return {
    message: "Genres fetched successfully",
    payload: {
      data: genres,
      errors: [],
      pagination,
    },
    status: "success",
    status_code: 200,
  };
};

export const getMainGenres = async (
  ck: ReturnType<typeof cookies>
): Promise<APIResponse<MainGenres[] | null>> => {
  const supabase = createClientWitoutCookies(ck);
  const mod = newNovelModules();
  // Validasi input

  const { data: payload, error } = await mod.getMainGenres(supabase);
  if (error) {
    return {
      message: "Failed to fetch genres",
      payload: {
        data: null,
        errors: [
          {
            message: "Failed to fetch genres",
            field: error.message,
          },
        ],
      },
      status: "error",
      status_code: 500,
    };
  }

  return {
    message: "Succes Test",
    payload: {
      data: payload as MainGenres[],
      errors: [],
    },
    status: "success",
    status_code: 200,
  };
};

export const getNovels = async (
  ck: ReturnType<typeof cookies>,
  param: GetNovelsRequest,
  session: Session
): Promise<APIResponse<NovelDetailResponse[] | null>> => {
  try {
    // Validasi input
    const validatedData = GetNovelsRequestSchema.parse(param);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;

    // Default page dan limit
    const page = validatedData.page || 1;
    const limit = validatedData.limit || 10;

    // Panggil NovelModules
    const { data, error } = await mod.findNovelsDynamic(
      validatedData.fields,
      validatedData.filters || [],
      validatedData.sort_by || "last_updated_desc",
      validatedData.scope,

      userId!,
      supabase,
      validatedData.without_pagination ? undefined : page,
      validatedData.without_pagination ? undefined : limit
    );

    if (error || !data) {
      // console.log("🚀 ~ error:", error);
      return mapSupabaseError(error, "Failed to fetch novels");
    }

    const { novels, total } = data;
    const totalPages = Math.ceil(total / limit);
    const nextPage = page < totalPages ? page + 1 : null;

    const pagination: IPagination = {
      has_next_page: page < totalPages,
      next_page: nextPage ? nextPage : undefined,
      current_page: page,
      total_pages: totalPages,
      total_items: total,
    };

    return {
      message: "Novels fetched successfully",
      payload: {
        data: novels,
        errors: [],
        pagination: validatedData.without_pagination ? undefined : pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to fetch novels");
  }
};

export const searchNovels = async (
  ck: ReturnType<typeof cookies>,
  params: SearchNovelRequest,
  session: Session
): Promise<APIResponse<NovelDetailResponse[] | null>> => {
  try {
    // Validasi input
    const validatedData = SearchNovelsRequestSchema.parse(params);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;

    // Default page dan limit
    const page = validatedData.page || 1;
    const limit = validatedData.limit || 10;

    // Panggil NovelModules
    const { data, error } = await mod.searchNovels(
      validatedData.title || "",
      validatedData.fuzzy,
      validatedData.fields,
      validatedData.filters,
      validatedData.sort_by || "last_updated_desc",
      validatedData.scope,
      page,
      limit,
      userId!,
      supabase
    );

    if (error || !data) {
      return mapSupabaseError(error, "Failed to search novels");
    }

    const { novels, total } = data;
    const totalPages = Math.ceil(total / limit);
    // console.log("🚀 ~ novels:", novels, "PARAMS", validatedData);
    const nextPage = page < totalPages ? page + 1 : null;

    const pagination: IPagination = {
      has_next_page: page < totalPages,
      next_page: nextPage ? nextPage : undefined,
      current_page: page,
      total_pages: totalPages,
      total_items: total,
    };

    return {
      message: "Novels searched successfully",
      payload: {
        data: novels,
        errors: [],
        pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to search novels");
  }
};

export const createNovel = async (
  ck: ReturnType<typeof cookies>,
  data: CreateNovelRequest,
  session: Session
): Promise<APIResponse<CreateNovelResponse | null>> => {
  try {
    // Validasi input
    const validatedData = CreateNovelRequestSchema.parse(data);
    // console.log("🚀 ~ validatedData:", validatedData);
    const supabase = createClientWitoutCookies(ck);

    if (session.user.is_anonymous) {
      return mapSupabaseError(
        null,
        "You cannot created novel because you are anonymous"
      );
    }
    // Validasi collaborative novel
    if (validatedData.is_collaborative && validatedData.source_team_id) {
      const exec = (await await supabase)
        .from("teams")
        .select("role")
        .eq("source_team_id", validatedData.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .single();

      const { data: member, error: memberError } = await exec;
      if (memberError || !member) {
        return mapSupabaseError(
          memberError,
          "User is not a member of the team"
        );
      }

      if (member.role !== "leader" && member.role !== "editor") {
        return {
          message: "Only leader or editor can create collaborative novel",
          payload: {
            data: null,
            errors: [
              {
                message: "Only leader or editor can create collaborative novel",
                field: "role",
              },
            ],
          },
          status: "error",
          status_code: 403,
        };
      }
    }

    // Siapkan data novel
    const novelData = {
      title: validatedData.title,
      pen_name: validatedData.pen_name,
      country_code: validatedData.country_code.toLowerCase(),
      status: validatedData.novel_status,
      gender_target: validatedData.gender_target,
      source_creator_id: session.user.user_id,
      description: validatedData.description || "",
      cover: validatedData.cover || null,
      audio_synopsis: validatedData.audio_synopsis || null,
      rate_age: validatedData.rate_age || null,
      is_collaborative: validatedData.is_collaborative,
      source_team_id: validatedData.source_team_id || null,
      submission_status: "none",
      last_updated: new Date().toISOString(),
      source_main_genre_id: validatedData.main_genre_id,
      // blur_hash_cover: "LB8NLIRkI[bI~7s.ENWC$xxZRkay",
    };

    // console.log("PAYLOAD FOR INSERTING DATA", novelData);
    // Gunakan transaksi untuk insert novel dan summary
    const exec = (await supabase)
      .from("novels")
      .insert(novelData)
      .select()
      .single();

    const { data: novel, error: novelError } = await exec;
    // console.log("🚀 ~ novel:", novel);
    if (novelError || !novel) {
      // console.log("🚀 ~ novelError:", novelError);

      return mapSupabaseError(novelError, "Failed to create novel");
    }

    // Insert novel_summary
    const summaryData = {
      source_novel_id: novel.novel_id,
      total_views: 0,
      total_transactions: 0,
      total_coins: 0,
      total_earnings: 0,
      created_at: new Date().toISOString(),
      last_updated: new Date().toISOString(),
    };
    // !REMOVE NOVEL SUMMARIES, SALMAB GAMAW UPDATE PUQI
    // const execSum = (await supabase)
    //   .from("novel_summaries")
    //   .insert(summaryData);

    // const { error: summaryError } = await execSum;
    // console.log("🚀 ~ summaryError:", summaryError);
    // if (summaryError) {
    //   return mapSupabaseError(summaryError, "Failed to create novel summary");
    // }

    // Insert genres jika ada
    if (validatedData.genres.length > 0) {
      const genresToInsert = validatedData.genres.map((genre_id) => ({
        source_novel_id: novel.novel_id,
        source_genre_id: genre_id,
      }));

      const execGenres = (await supabase)
        .from("novel_genres")
        .insert(genresToInsert);

      const { error: genresError } = await execGenres;
      // console.log("🚀 ~ genresError:", genresError);
      if (genresError) {
        return mapSupabaseError(genresError, "Failed to create novel genres");
      }
    }
    // console.log("Successd Created novel");
    // Kembalikan respons
    return {
      message: "Novel created successfully",
      payload: {
        data: {
          novel_id: novel.novel_id,
          title: novel.title,
          pen_name: novel.pen_name,
          country_code: novel.country_code,
          submission_status: novel.submission_status,
          source_main_genre_id: novel.source_main_genre_id,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to create novel");
  }
};

export const updateNovel = async (
  ck: ReturnType<typeof cookies>,
  data: UpdateNovelRequest,
  session: Session,
  novel_id: number
): Promise<APIResponse<UpdateNovelResponse | null>> => {
  try {
    // Validate input
    const validatedData = UpdateNovelRequestSchema.parse(data);
    // console.log("🚀 ~ validatedData:", validatedData);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    if (!session) {
      return MISSING_SESSION as APIResponse<null>;
    }

    const { data: novel, error: novelError } = await mod.findNovelByID(
      novel_id,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    const ownershipError = await validateOwnership(
      novel,
      session,
      mod,
      supabase
    );
    if (ownershipError) return ownershipError;

    // Check publish and approval status
    const { data: isNeverApproved, error: rpcError } = await (
      await supabase
    ).rpc("is_novel_never_approved", { novel_id: novel.novel_id });
    if (rpcError) {
      console.error("RPC Error:", rpcError);
      return mapSupabaseError(
        rpcError,
        "Failed to check novel approval status"
      );
    }
    // console.log("🚀 ~ isNeverApproved:", isNeverApproved);

    if (novel.is_published_to_app || !isNeverApproved) {
      // Check for existing active draft
      const { data: existingDraft, error: existingDraftError } = await (
        await supabase
      )
        .from("novel_drafts")
        .select("*")
        .eq("source_novel_id", novel_id)
        .eq("is_active", true)
        .eq("status", "pending")
        .single();

      if (existingDraftError && existingDraftError.code !== "PGRST116") {
        return mapSupabaseError(
          existingDraftError,
          "Failed to check existing drafts"
        );
      }

      // Prepare draft data
      const draftData = {
        source_novel_id: novel_id,
        created_by_id: session.user.user_id,
        title: validatedData?.title || existingDraft?.title || novel.title,
        description:
          validatedData?.description ||
          existingDraft?.description || // Perbaikan di sini
          novel.description,
        cover: validatedData?.cover || existingDraft?.cover || novel.cover, // Perbaikan di sini
        audio_synopsis:
          validatedData?.audio_synopsis ||
          existingDraft?.audio_synopsis || // Perbaikan di sini
          novel.audio_synopsis,
        pen_name:
          validatedData?.pen_name || existingDraft?.pen_name || novel.pen_name,
        rate_age:
          validatedData?.rate_age || existingDraft?.rate_age || novel.rate_age,
        gender_target:
          validatedData?.gender_target ||
          existingDraft?.gender_target ||
          novel.gender_target,
        source_main_genre_id:
          validatedData?.main_genre_id ||
          existingDraft?.source_main_genre_id ||
          novel.source_main_genre_id,
        genres: validatedData?.genres || existingDraft?.genres || [], // Perbaikan di sini
        original_data: {
          title: novel.title,
          description: novel.description,
          cover: novel.cover,
          audio_synopsis: novel.audio_synopsis,
          pen_name: novel.pen_name,
          rate_age: novel.rate_age,
          gender_target: novel.gender_target,
          source_main_genre_id: novel.source_main_genre_id,
          genres: await (
            await supabase
          )
            .from("novel_genres")
            .select("source_genre_id")
            .eq("source_novel_id", novel_id)
            .then(({ data }) => data?.map((g) => g.source_genre_id) || []),
        },
        status: "pending",
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      let draft;
      if (existingDraft) {
        // Update existing active draft
        const { data: updatedDraft, error: updateDraftError } = await (
          await supabase
        )
          .from("novel_drafts")
          .update(draftData)
          .eq("draft_id", existingDraft.draft_id)
          .select()
          .single();
        if (updateDraftError || !updatedDraft) {
          return mapSupabaseError(
            updateDraftError,
            "Failed to update novel draft"
          );
        }
        draft = updatedDraft;
      } else {
        // Create new draft
        const { data: newDraft, error: newDraftError } = await (await supabase)
          .from("novel_drafts")
          .insert(draftData)
          .select()
          .single();
        if (newDraftError || !newDraft) {
          return mapSupabaseError(
            newDraftError,
            "Failed to create novel draft"
          );
        }
        draft = newDraft;
      }
      // console.log("FINISHED PROCESSED DRAFT", draft);
      return {
        message: "Novel update request submitted for review",
        payload: {
          data: {
            novel_id: novel_id,
            title: draft.title,
            description: draft.description || "",
            cover: draft.cover || undefined,
            rate_age: draft.rate_age || 0,
            gender_target: draft.gender_target,
            submission_status: novel.submission_status,
          },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    // Prepare updates for direct novel update
    const updates: { [key: string]: any } = {};
    if (validatedData.title) updates.title = validatedData.title;
    if (validatedData.description)
      updates.description = validatedData.description;
    if (validatedData.cover) updates.cover = validatedData.cover;
    if (validatedData.audio_synopsis)
      updates.audio_synopsis = validatedData.audio_synopsis;
    if (validatedData.pen_name) updates.pen_name = validatedData.pen_name;
    if (validatedData.rate_age !== undefined)
      updates.rate_age = validatedData.rate_age;
    if (validatedData.gender_target)
      updates.gender_target = validatedData.gender_target;
    if (validatedData.main_genre_id)
      updates.source_main_genre_id = validatedData.main_genre_id;
    updates.last_updated = new Date().toISOString();

    // Update novel
    if (Object.keys(updates).length > 0) {
      const { error: updateError } = await mod.updateNovel(
        novel_id,
        updates,
        supabase
      );
      if (updateError) {
        // console.log("🚀 ~ updateError:", updateError);
        return mapSupabaseError(updateError, "Failed to update novel");
      }
    }

    // Update genres if provided
    if (validatedData.genres && validatedData.genres.length > 0) {
      // Fetch existing genres
      const { data: existingGenres, error: genresError } = await (
        await supabase
      )
        .from("novel_genres")
        .select("source_genre_id")
        .eq("source_novel_id", novel_id);
      if (genresError) {
        return mapSupabaseError(genresError, "Failed to fetch existing genres");
      }

      const existingGenreIds = existingGenres.map((g) => g.source_genre_id);
      const newGenreIds = validatedData.genres;

      // Determine genres to delete
      const genresToDelete = existingGenreIds.filter(
        (id) => !newGenreIds.includes(id)
      );
      // Determine genres to add
      const genresToAdd = newGenreIds
        .filter((id) => !existingGenreIds.includes(id))
        .map((genre_id) => ({
          source_novel_id: novel_id,
          source_genre_id: genre_id,
        }));

      // Delete unnecessary genres
      if (genresToDelete.length > 0) {
        const { error: deleteError } = await (await supabase)
          .from("novel_genres")
          .delete()
          .eq("source_novel_id", novel_id)
          .in("source_genre_id", genresToDelete);
        if (deleteError) {
          return mapSupabaseError(deleteError, "Failed to delete genres");
        }
      }

      // Add new genres
      if (genresToAdd.length > 0) {
        const { error: insertError } = await (await supabase)
          .from("novel_genres")
          .insert(genresToAdd);
        if (insertError) {
          return mapSupabaseError(insertError, "Failed to insert new genres");
        }
      }
    }

    // Fetch updated novel
    const { data: updatedNovel, error: fetchError } = await (await supabase)
      .from("novels")
      .select("*")
      .eq("novel_id", novel_id)
      .single();
    if (fetchError || !updatedNovel) {
      return mapSupabaseError(fetchError, "Failed to fetch updated novel");
    }

    return {
      message: "Novel updated successfully",
      payload: {
        data: updatedNovel,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to update novel");
  }
};
export const deleteNovel = async (
  ck: ReturnType<typeof cookies>,
  data: { novel_id: number },
  session: Session
): Promise<APIResponse<null>> => {
  // console.log("🚀 ~ session:", session);
  try {
    // Validasi input
    const validatedData = DeleteNovelRequestSchema.parse({
      novel_id: data.novel_id,
      acces_token: session.accessToken!,
    });
    // console.log("🚀 ~ validatedData:", validatedData);
    const mod = newNovelModules();
    const supabase = createClientWitoutCookies(ck);

    const { data: novel, error: novelError } = await mod.findNovelByID(
      validatedData.novel_id,
      supabase
    );
    // console.log("🚀 ~ novel:", novel);
    if (novelError || !novel) {
      // console.log("🚀 ~ novelError:", novelError);
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validasi izin pengguna
    let isAuthorized = false;
    if (novel.source_creator_id === session.user.user_id) {
      isAuthorized = true;
    } else if (novel.is_collaborative && novel.source_team_id) {
      const execTeam = (await supabase)
        .from("teams")
        .select("role")
        .eq("source_team_id", novel.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .eq("role", "leader")
        .single();
      const { data: member, error: memberError } = await execTeam;
      if (memberError) {
        return mapSupabaseError(memberError, "Failed to check team leader");
      }

      if (member) {
        isAuthorized = true;
      }
    }

    if (!isAuthorized) {
      return {
        message: "Only the creator or team leader can delete this novel",
        payload: {
          data: null,
          errors: [
            {
              message: "Only the creator or team leader can delete this novel",
              field: "authorization",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    if (novel.submission_status === "in_review") {
      return {
        message: "Cannot delete a novel that is in review",
        payload: {
          data: null,
          errors: [
            {
              message: "Cannot delete a novel that is in review",
              field: "submission_status",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    const { data: summaris, error: summarisError } =
      await mod.findNovelSummaryByNovelID(validatedData.novel_id, supabase);

    // ! REMOVE SUMMARIS
    // Periksa status publikasi dan transaksi
    // if (
    //   novel.is_published_to_app &&
    //   novel.novel_summaries.total_transactions > 0
    // )

    if (novel.is_published_to_app && summaris && summaris.total_coins > 0) {
      return {
        message: "Cannot delete a published novel with transactions",
        payload: {
          data: null,
          errors: [
            {
              message: "Cannot delete a published novel with transactions",
              field: "is_published_to_app",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }
    const execDeleteUnlockedChapter = (await supabase)
      .from("unlocked_chapter")
      .delete()
      .eq("source_novel_id", validatedData.novel_id);
    const { error: deleteUnlockedChapterError } =
      await execDeleteUnlockedChapter;
    if (deleteUnlockedChapterError) {
      // console.log(
      //   "🚀 ~ deleteUnlockedChapterError:",
      //   deleteUnlockedChapterError
      // );
      return mapSupabaseError(
        deleteUnlockedChapterError,
        "Failed to delete unlocked chapter"
      );
    }

    const execDeleteNovelHistoryViewed = (await supabase)
      .from("histories_viewed")
      .delete()
      .eq("source_novel_id", validatedData.novel_id);

    const { error: deleteUnlockedChapterHistoryViewedError } =
      await execDeleteNovelHistoryViewed;
    if (deleteUnlockedChapterHistoryViewedError) {
      // console.log(
      //   "🚀 ~ deleteUnlockedChapterHistoryViewedError:",
      //   deleteUnlockedChapterHistoryViewedError
      // );
      return mapSupabaseError(
        deleteUnlockedChapterHistoryViewedError,
        "Failed to delete novel history viewed"
      );
    }

    const execDeleteNovelHistoryReading = (await supabase)
      .from("histories_reading")
      .delete()
      .eq("source_novel_id", validatedData.novel_id);

    const { error: deleteNovelHistoryReading } =
      await execDeleteNovelHistoryReading;
    if (deleteNovelHistoryReading) {
      // console.log("🚀 ~ deleteNovelHistoryReading:", deleteNovelHistoryReading);
      return mapSupabaseError(
        deleteNovelHistoryReading,
        "Failed to delete novel history Reading"
      );
    }

    const execDeleteChapterSummary = (await supabase)
      .from("chapter_summaries")
      .delete()
      .eq("source_novel_id", validatedData.novel_id);

    const { error: deleteChapterSummaryError } = await execDeleteChapterSummary;
    if (deleteChapterSummaryError) {
      // console.log("🚀 ~ deleteChapterSummaryError:", deleteChapterSummaryError);
      return mapSupabaseError(
        deleteChapterSummaryError,
        "Failed to delete chapter summary"
      );
    }

    const execDeleteChapter = (await supabase)
      .from("chapters")
      .delete()
      .eq("source_novel_id", validatedData.novel_id);
    const { error: deleteChapterError } = await execDeleteChapter;

    if (deleteChapterError) {
      // console.log("🚀 ~ deleteChapterError:", deleteChapterError);
      return mapSupabaseError(deleteChapterError, "Failed to delete chapter");
    }

    // const execDeleteNovelSummaries = (await supabase)
    //   .from("novel_summaries")
    //   .delete()
    //   .eq("source_novel_id", validatedData.novel_id);

    // const { error: deleteNovelSummariesError } = await execDeleteNovelSummaries;
    // if (deleteNovelSummariesError) {
    //   console.log("🚀 ~ deleteNovelSummariesError:", deleteNovelSummariesError);
    //   return mapSupabaseError(
    //     deleteNovelSummariesError,
    //     "Failed to delete novel summaries"
    //   );
    // }

    const execNov = (await supabase)
      .from("novels")
      .delete()
      .eq("novel_id", validatedData.novel_id);

    const { error: deleteError } = await execNov;
    // console.log("🚀 ~ deleteError:", deleteError);
    if (deleteError) {
      return mapSupabaseError(deleteError, "Failed to delete novel");
    }

    return {
      message: "Novel deleted successfully",
      payload: {
        data: null,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to delete novel");
  }
};

export const getChapters = async (
  ck: ReturnType<typeof cookies>,
  novel_id: number,
  data: ChapterListRequest,
  session: Session
): Promise<APIResponse<ChapterResponse[] | null>> => {
  const validatedData = ChapterListRequestSchema.parse({ ...data, novel_id });
  const supabase = createClientWitoutCookies(ck);

  const mod = newNovelModules();
  const { data: novel, error: novelError } = await mod.findNovelByID(
    novel_id,
    supabase
  );
  if (novelError || !novel) {
    return mapSupabaseError(novelError, "Novel not found");
  }
  let accessRole;

  if (session.user.role === "admin" || session.user.role === "official") {
    accessRole = session.user.role;
  } else if (novel.source_creator_id === session.user.user_id) {
    accessRole = "creator";
  } else if (novel.is_collaborative && novel.source_team_id) {
    const { data: member, error: memberError } = await mod.findTeamMember(
      novel.source_team_id,
      session.user.user_id!,
      supabase
    );
    if (memberError) {
      return mapSupabaseError(memberError, "Failed to get team member");
    }
    if (member) {
      accessRole = "team_member";
    }
  }
  // const { data: chapters, error } = await (await supabase)
  //   .from("chapters")
  //   .select(
  //     "chapter_id, content, title, word_count, paragraph_count, created_at, updated_at, is_published"
  //   )
  //   .eq("source_novel_id", novel_id);

  // if (error) {
  //   return mapSupabaseError(error, "Failed to get chapters");
  // }
  const { data: chapters, error } = await (
    await supabase
  ).rpc("get_chapters_with_drafts", {
    novel_id,
  });

  if (error) {
    // console.log("🚀 ~ error:", error);

    return mapSupabaseError(error, "Failed to get chapters");
  }
  return {
    message: "Chapters found",
    payload: {
      data: chapters,
      errors: [],
    },
    status: "success",
    status_code: 200,
  };
};
async function findChaptersByNovelIDWithPagination(
  validatedData: { novel_id: number; page: number; limit: number },
  supabase: SupabaseServerInstance
): Promise<APIResponse<ChapterResponse[] | null>> {
  const { novel_id, page, limit } = validatedData;

  const offset = (page - 1) * limit;

  const client = await supabase;

  // Ambil total item dulu
  const { count, error: countError } = await client
    .from("chapters")
    .select("chapter_id", { count: "exact", head: true })
    .eq("source_novel_id", novel_id);

  if (countError) {
    return mapSupabaseError(countError, "Failed to count chapters");
  }

  // Ambil data dengan limit dan offset
  const { data: chapters, error } = await client
    .from("chapters")
    .select(
      "chapter_id, content, title, word_count, paragraph_count, created_at, updated_at, is_published"
    )
    .eq("source_novel_id", novel_id)
    .order("created_at", { ascending: true })
    .range(offset, offset + limit - 1);

  if (error) {
    return mapSupabaseError(error, "Failed to get chapters");
  }

  const totalItems = count ?? 0;
  const totalPages = Math.ceil(totalItems / limit);
  const hasNextPage = page < totalPages;

  return {
    message: "Chapters found",
    payload: {
      data: chapters,
      errors: [],
      pagination: {
        current_page: page,
        next_page: hasNextPage ? page + 1 : undefined,
        has_next_page: hasNextPage,
        total_items: totalItems,
        total_pages: totalPages,
      },
    },
    status: "success",
    status_code: 200,
  };
}

export const getNovelDetail = async (
  ck: ReturnType<typeof cookies>,
  novelId: number,
  withChapters: boolean,
  session: Session
): Promise<APIResponse<NovelDetailResponse | null>> => {
  try {
    if (novelId <= 0) {
      return {
        message: "Invalid novel_id",
        payload: {
          data: null,
          errors: [{ message: "Invalid novel_id", field: "novel_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    const platform = "web" as Platform; // Asumsi default 'web' jika tidak ada
    const userRole = session.user.role || "user";

    // Ambil detail novel dan genres
    const { data: novelData, error: novelError } =
      await mod.findNovelByIDWithGenres(novelId, supabase);
    if (novelError || !novelData) {
      // console.log("🚀 ~ novelError:", novelError);
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Tentukan is_creator
    let isCreator = false;
    if (userRole === "admin") {
      isCreator = true;
    } else if (userId && novelData.source_creator_id === userId) {
      isCreator = true;
    } else if (
      userId &&
      novelData.is_collaborative &&
      novelData.source_team_id
    ) {
      const { data: member, error: memberError } = await mod.findTeamMember(
        Number(novelData.source_team_id),
        userId,
        supabase
      );
      if (!memberError && member) {
        isCreator = true;
      }
    }

    let totalCoins;
    const { data: coinsData, error: coinsError } = await mod.findChapterCoins(
      novelId,
      isCreator,
      userId!,
      supabase
    );
    if (coinsError) {
      // console.log("🚀 ~ coinsError:", coinsError);
      return mapSupabaseError(coinsError, "Failed to fetch chapter coins");
    }
    totalCoins = coinsData?.total_coins || 0;
    // Ambil komentar
    const { data: comments, error: commentsError } =
      await mod.findNovelComments(novelId, supabase);
    if (commentsError) {
      // console.log("🚀 ~ commentsError:", commentsError);
      return mapSupabaseError(commentsError, "Failed to fetch comments");
    }

    // Periksa apakah pengguna telah berkomentar
    let hasCommented = false;
    if (platform === "mobile" && userId) {
      const { data: commented, error: commentError } =
        await mod.userHasCommentedNovel(novelId, userId, supabase);
      if (commentError) {
        // console.log("🚀 ~ commentError:", commentError);
        return mapSupabaseError(
          commentError,
          "Failed to check if user has commented"
        );
      }
      hasCommented = commented;
    }

    // Ambil chapter jika withChapters true
    let chapters: ChapterDetail[] = [];
    if (withChapters) {
      const { data: chaptersData, error: chaptersError } =
        await mod.findChaptersIDByNovelID(novelId, supabase);
      if (chaptersError && !chaptersData) {
        // console.log("🚀 ~ chaptersError:", chaptersError);
        return mapSupabaseError(chaptersError, "Failed to fetch chapters");
      }
      // console.log("🚀 ~ getNovelDetail ~ chaptersData:", chaptersData);

      chapters = chaptersData!.map((c: any) => ({
        chapter_id: c.chapter_id,
        created_at: c.created_at,
        chapter_title: c.title,
        coins: c.coins,
        is_published: c.is_published,
        chapter_audio: c.chapter_audio,
      }));

      // Jika user adalah admin, filter chapters yang tidak sedang dijadwalkan
      if (userRole === "admin") {
        // Ambil chapter_id yang sedang dijadwalkan (status = 'pending')
        const { data: scheduledChapters, error: scheduleError } = await (
          await supabase
        )
          .from("chapter_publish_schedules")
          .select("source_chapter_id")
          .eq("status", "pending")
          .eq("source_novel_id", novelId);

        if (scheduleError && scheduledChapters) {
          console.error("Error fetching scheduled chapters:", scheduleError);
          // return { data: null, error: scheduleError };
        } else {
          // Buat set dari chapter_id yang sedang dijadwalkan
          const scheduledChapterIds = new Set(
            scheduledChapters?.map((sc: any) => sc.source_chapter_id) || []
          );

          // Filter chapters yang tidak ada di scheduledChapterIds
          chapters = chapters.filter(
            (chapter) => !scheduledChapterIds.has(chapter.chapter_id)
          );
        }
      }
    }

    // Ambil last_reading jika novel sudah dipublikasikan
    let lastReading: ChapterLastReadedResponse | null = null;
    if (platform === "mobile" && novelData.is_published_to_app && userId) {
      const { data: lastReadingData, error: lastReadingError } =
        await mod.findLastReading(novelId, userId, supabase);
      if (lastReadingError) {
        return mapSupabaseError(
          lastReadingError,
          "Failed to fetch last reading"
        );
      }
      lastReading = lastReadingData;
    }

    // Update riwayat tampilan untuk platform mobile
    if (platform === "mobile" && novelData.is_published_to_app && userId) {
      const { error: historyError } = await mod.upsertNovelHistoryViewed(
        novelId,
        userId,
        supabase
      );
      if (historyError) {
        return mapSupabaseError(historyError, "Failed to update view history");
      }
    }
    let shouldBeReAttempt = false;

    if (novelData.submission_status === "approved") {
      const { data, error } = await (
        await supabase
      ).rpc("should_be_reattempt", {
        novel_id: novelData.novel_id,
      });

      if (error) {
        return mapSupabaseError(error, "Failed to check should be reattempt");
      } else {
        shouldBeReAttempt = data === true;
      }
    }
    let activeSchaduleSumary: PublishScheduleSummary | undefined;
    if (isCreator) {
      const { data, error } = await mod.getActiveScheduleSummaryByNovelId(
        supabase,
        novelId
      );

      if (data) {
        activeSchaduleSumary = data;
      }
    }
    // Bangun respons
    const response: NovelDetailResponse = {
      novel_id: novelData.novel_id,
      title: novelData.title,
      cover: novelData.cover,
      description: novelData.description,
      status: novelData.status,
      audio_synopsis: novelData.audio_synopsis,
      source_creator_id: novelData.source_creator_id,
      rate_age: novelData.rate_age,
      gender_target: novelData.gender_target,
      country_code: novelData.country_code,
      pen_name: novelData.pen_name,
      is_collaborative: novelData.is_collaborative,
      source_team_id: novelData.source_team_id,
      submission_status: novelData.submission_status,
      is_published_to_app: novelData.is_published_to_app,
      total_chapters: novelData.total_chapters,
      total_comments: novelData.total_comments,
      total_views: novelData.total_views,
      total_purchases: novelData.total_purchases,
      total_coins: totalCoins,
      is_creator: isCreator,
      total_words: novelData.total_words,
      created_at: novelData.created_at,
      updated_at: novelData.updated_at,
      genres: novelData.genres,
      has_commented: hasCommented,
      should_reattempt: shouldBeReAttempt,
      source_main_genre_id: novelData.source_main_genre_id,
      active_schadule_sumary: activeSchaduleSumary,
    };

    response.chapters = chapters;

    if (lastReading) {
      response.last_reading = lastReading;
    }
    if (comments) {
      response.comments = comments as CommentDetailResponse[];
    }
    return {
      message: "Novel detail fetched successfully",
      payload: {
        data: response,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to fetch novel detail");
  }
};

// Fungsi bantu untuk validasi kepemilikan
export async function validateOwnership(
  novel: any,
  session: Session,
  mod: NovelModules,
  supabase: SupabaseServerInstance
): Promise<APIResponse<any> | null> {
  const userId = session.user.user_id;
  const role = session.user.role || "user";

  if (role === "user" || role == "creator") {
    if (novel.is_collaborative) {
      if (!novel.source_team_id) {
        return {
          message: "Invalid team ID for collaborative novel",
          payload: {
            data: null,
            errors: [{ message: "Invalid team ID", field: "source_team_id" }],
          },
          status: "error",
          status_code: 400,
        };
      }
      const { data: member, error: memberError } = await mod.findTeamMember(
        novel.source_team_id,
        userId!,
        supabase
      );
      // console.log("🚀 ~ memberError:", memberError);
      if (
        memberError ||
        !member ||
        !["leader", "editor"].includes(member.role)
      ) {
        return {
          message: "Only leader or editor can submit novel",
          payload: {
            data: null,
            errors: [{ message: "Unauthorized", field: "role" }],
          },
          status: "error",
          status_code: 403,
        };
      }
    } else if (novel.source_creator_id !== userId) {
      return {
        message: "User is not the creator of the novel",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "source_creator_id" }],
        },
        status: "error",
        status_code: 403,
      };
    }
  }
  return null;
}

// Fungsi bantu untuk validasi submission novel

// TODO:DIBAWAH INI YANG AMAN (KONDISI AWAL)
// export const reviewSubmission = async (
//   ck: ReturnType<typeof cookies>,
//   submission_id: number,
//   data: ReviewSubmissionRequest,
//   session: Session
// ): Promise<APIResponse<ReviewSubmissionResponse | null>> => {
//   try {
//     const validatedData = ReviewSubmissionRequestSchema.parse(data);
//     const supabase = createClientWitoutCookies(ck);
//     const mod = newNovelModules();
//     const userId = session.user.user_id;

//     if (!userId) {
//       return {
//         message: "User not found",
//         payload: {
//           data: null,
//           errors: [{ message: "User not found", field: "user_id" }],
//         },
//         status: "error",
//         status_code: 404,
//       };
//     }

//     // Validasi admin
//     const { data: user, error: userError } = await mod.findUserByID(
//       userId!,
//       supabase
//     );
//     if (userError || !user || user.role !== "admin") {
//       return {
//         message: "Only admins can review submissions",
//         payload: {
//           data: null,
//           errors: [{ message: "Unauthorized", field: "role" }],
//         },
//         status: "error",
//         status_code: 403,
//       };
//     }

//     // Cari submission
//     const { data: submission, error: submissionError } =
//       await mod.findSubmissionById(submission_id, supabase);
//     if (submissionError || !submission) {
//       return mapSupabaseError(submissionError, "Submission not found");
//     }

//     // Cari novel
//     const { data: novel, error: novelError } = await mod.findNovelByID(
//       submission.source_novel_id,
//       supabase
//     );
//     if (novelError || !novel) {
//       return mapSupabaseError(novelError, "Novel not found");
//     }

//     // Validasi status submission
//     if (!["in_review"].includes(submission.submission_status)) {
//       return {
//         message: `Submission is not in submitted or in_review status, current: ${submission.submission_status}`,
//         payload: {
//           data: null,
//           errors: [
//             {
//               message: "Invalid submission status",
//               field: "submission_status",
//             },
//           ],
//         },
//         status: "error",
//         status_code: 400,
//       };
//     }
//     let chaptersValue: ChapterResponse[] = [];
//     // Validasi chapter coins jika approved
//     if (validatedData.status === "approved") {
//       const { data: chapters, error: chaptersError } =
//         await mod.findChaptersByNovelID(submission.source_novel_id, supabase, [
//           "coins",
//           "chapter_id",
//           "content",
//         ]);
//       console.log("🚀 ~ chapters:", chapters);
//       if (chaptersError || !chapters) {
//         return mapSupabaseError(chaptersError, "Failed to fetch chapters");
//       }

//       if (chapters.length !== validatedData?.chapter_coins?.length) {
//         return {
//           message: `Chapter coins count (${chapters.length}) does not match chapter count (${validatedData?.chapter_coins?.length})`,
//           payload: {
//             data: null,
//             errors: [
//               { message: "Invalid chapter count", field: "chapter_coins" },
//             ],
//           },
//           status: "error",
//           status_code: 400,
//         };
//       }
//       const chapterIds = new Set(chapters.map((c) => c.chapter_id));

//       for (const coin of validatedData.chapter_coins) {
//         if (!chapterIds.has(coin.chapter_id)) {
//           return {
//             message: `Invalid chapter ID: ${coin.chapter_id}`,
//             payload: {
//               data: null,
//               errors: [{ message: "Invalid chapter ID", field: "chapter_id" }],
//             },
//             status: "error",
//             status_code: 400,
//           };
//         }
//       }

//       chaptersValue = chapters;
//     }

//     // Buat review
//     const review = {
//       source_submission_id: submission_id,
//       source_reviewer_id: userId,
//       status: validatedData.status,
//       notes: validatedData.notes || null,
//     };

//     // Tentukan status baru dan update novel
//     const newSubmissionStatus =
//       validatedData.status === "approved" ? "approved" : "rejected";
//     const novelUpdates: Record<string, any> = {
//       submission_status: newSubmissionStatus,
//       last_updated: new Date().toISOString(),
//       publication_date: new Date().toISOString(),
//       ...(validatedData.audio_synopsis && {
//         audio_synopsis: validatedData.audio_synopsis,
//       }),
//     };
//     if (validatedData.status === "approved") {
//       novelUpdates.is_published_to_app = true;
//       novelUpdates.publication_date = new Date().toISOString();
//       if (validatedData.audio_synopsis) {
//         novelUpdates.audio_synopsis = validatedData.audio_synopsis;
//       }
//     }

//     // Batch operasi (simulasi transaksi)
//     const { data: reviewData, error: reviewError } = await mod.createReview(
//       review,
//       supabase
//     );
//     if (reviewError || !reviewData) {
//       console.log("🚀 ~ reviewError:", reviewError);
//       return mapSupabaseError(reviewError, "Failed to create review");
//     }

//     const { error: submissionUpdateError } = await mod.updateSubmissionStatus(
//       submission_id,
//       newSubmissionStatus,
//       supabase
//     );
//     if (submissionUpdateError) {
//       console.log("🚀 ~ submissionUpdateError:", submissionUpdateError);
//       return mapSupabaseError(
//         submissionUpdateError,
//         "Failed to update submission"
//       );
//     }

//     const { error: novelUpdateError } = await mod.updateNovel(
//       submission.source_novel_id,
//       novelUpdates,
//       supabase
//     );
//     if (novelUpdateError) {
//       console.log("🚀 ~ novelUpdateError:", novelUpdateError);
//       return mapSupabaseError(novelUpdateError, "Failed to update novel");
//     }

//     // Update chapters jika approved
//     let totalCoins = 0;
//     let numIndex = 1;
//     if (validatedData.status === "approved" && validatedData.chapter_coins) {
//       for (const coin of validatedData.chapter_coins) {
//         const chapter = chaptersValue.find(
//           (c) => c.chapter_id === coin.chapter_id
//         );
//         if (!chapter?.content) {
//           const wrap = mapSupabaseError(
//             !chapter?.content,
//             "Something went wrong,whilde matching data content with chapter ID on Chapter Validated ID, return "
//           );
//           console.log("🚀 ~ Error on Find Content:", wrap);

//           return wrap;
//         }

//         const { error: chapterError } = await mod.updateChapter(
//           coin.chapter_id,
//           {
//             coins: coin.coins,
//             is_published: true,
//             chapter_number: numIndex,
//             updated_at: new Date().toISOString(),
//             content:
//               validateContentType(chapter.content) === "string"
//                 ? chapter.content
//                 : normalizeTextPreserveLeadingSpaces(
//                     convertEditorJSToPlainText(chapter.content)
//                   ),
//             ...(coin.chapter_audio && { chapter_audio: coin.chapter_audio }),
//           },
//           supabase
//         );
//         if (chapterError) {
//           return mapSupabaseError(
//             chapterError,
//             `Failed to update chapter ${coin.chapter_id}`
//           );
//         }

//         totalCoins += coin.coins;
//         numIndex++;
//       }
//     }

//     // Buat notifikasi
//     const notificationType =
//       validatedData.status === "approved"
//         ? "review_approved"
//         : "review_rejected";
//     const notes = validatedData.notes || "No notes provided";
//     const notificationMessage = `Your novel '${novel.title}' has been ${validatedData.status}. Notes: ${notes}`;
//     const notification = {
//       source_user_id: novel.source_creator_id,
//       type: notificationType,
//       title: `Novel ${validatedData.status}`,
//       message: notificationMessage,
//       redirect_url: `/https:fiksiplus.com/reviews/${reviewData.review_id}`,
//     };
//     const { error: creatorNotifError } = await mod.createNotification(
//       notification,
//       supabase
//     );
//     if (creatorNotifError) {
//       console.log("🚀 ~ creatorNotifError:", creatorNotifError);
//       return mapSupabaseError(
//         creatorNotifError,
//         "Failed to create creator notification"
//       );
//     }

//     // Notifikasi untuk tim jika kolaboratif
//     if (novel.is_collaborative && novel.source_team_id) {
//       const { data: members, error: membersError } =
//         await mod.findTeamMembersByTeamID(novel.source_team_id, supabase);
//       if (membersError) {
//         return mapSupabaseError(membersError, "Failed to fetch team members");
//       }
//       for (const member of members || []) {
//         if (member.source_user_id !== novel.source_creator_id) {
//           const teamNotif = {
//             ...notification,
//             source_user_id: member.source_user_id,
//           };
//           const { error: teamNotifError } = await mod.createNotification(
//             teamNotif,
//             supabase
//           );
//           console.log("🚀 ~ teamNotifError:", teamNotifError);
//           if (teamNotifError) {
//             return mapSupabaseError(
//               teamNotifError,
//               "Failed to create team notification"
//             );
//           }
//         }
//       }
//     }

//     // TODO: Implementasi pengiriman email notifikasi (di luar scope Supabase)
//     // Contoh placeholder: await sendNotificationEmail(...);

//     return {
//       message: "Submission reviewed successfully",
//       payload: {
//         data: {
//           review_id: reviewData.review_id,
//           submission_id,
//           novel_id: submission.source_novel_id,
//           submission_status: newSubmissionStatus,
//           submitted_at: submission.submitted_at,
//         },
//         errors: [],
//       },
//       status: "success",
//       status_code: 200,
//     };
//   } catch (err: any) {
//     console.log("🚀 ~ err:", err);
//     return mapSupabaseError(err, "Failed to review submission");
//   }
// };
// TODO:DIATAS INI YANG AMAN KONDSII AWAL
export const getSubmissionHistory = async (
  ck: ReturnType<typeof cookies>,
  novel_id: number,
  session: Session,
  query: { next_id?: number; limit?: number }
): Promise<APIResponse<SubmissionHistoryResponse[] | null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const limit = query.limit || 10;

    // Cari novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novel_id,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validasi kepemilikan
    const ownershipError = await validateOwnership(
      novel,
      session,
      mod,
      supabase
    );
    if (ownershipError) return ownershipError;

    // Ambil riwayat submission
    const { data: submissions, error: submissionError } =
      await mod.findNovelSubmissions(novel_id, query.next_id, limit, supabase);
    if (submissionError || !submissions) {
      return mapSupabaseError(submissionError, "Failed to fetch submissions");
    }

    const hasNext = submissions.length > limit;
    const submissionData = hasNext ? submissions.slice(0, limit) : submissions;
    const nextId = hasNext
      ? submissionData[submissionData.length - 1].submission_id
      : null;

    const pagination: CursorPagination = {
      has_next: hasNext,
      next_id: nextId,
      limit,
    };

    return {
      message: "Submission history fetched successfully",
      payload: {
        data: submissionData,
        pagination,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch submission history");
  }
};

//* UNPUBLISHED MODULES

export const requestUnpublishNovel = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  novelId: number,
  data: UnpublishNovelRequest
): Promise<APIResponse<UnpublishNovelResponse | null>> => {
  try {
    const validatedData = UnpublishNovelRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    const isAdmin = session.user.role === "admin";
    if (!session.user.user_id) {
      return MISSING_SESSION as APIResponse<null>;
    }
    // Validasi novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novelId,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }
    if (!novel.is_published_to_app) {
      return {
        message: "Novel is not published",
        payload: {
          data: null,
          errors: [{ message: "Novel is not published", field: "novel_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    if (!isAdmin) {
      // Validate ownership for non-admins
      const ownershipError = await validateOwnership(
        novel,
        session,
        mod,
        supabase
      );
      if (ownershipError) return ownershipError;

      // Check active unpublish request
      const { data: existing, error: existingError } =
        await mod.getActiveUnpublishRequest(novelId, supabase);
      if (
        existingError &&
        !existingError.details.includes("The result contains 0 rows")
      ) {
        return mapSupabaseError(
          existingError,
          "Failed to check active unpublish request"
        );
      }
      if (existing) {
        return {
          message: "An active unpublish request already exists",
          payload: {
            data: null,
            errors: [{ message: "Request exists", field: "novel_id" }],
          },
          status: "error",
          status_code: 400,
        };
      }
    }
    // Cek transaksi
    const { data: summary, error: summaryError } =
      await mod.findNovelSummaryByNovelID(novelId, supabase);
    if (
      summaryError &&
      !summaryError.details.includes("The result contains 0 rows")
    ) {
      return mapSupabaseError(summaryError, "Failed to check novel summary");
    }
    const hasTransactions = !summary ? false : summary.total_transactions > 0;
    // console.log("🚀 ~ hasTransactions:", hasTransactions);

    const request: UnpublishNovelResponse = {
      source_novel_id: novelId,
      requested_by_id: userId!,
      reason: validatedData.reason,
      status: isAdmin ? "processed_unpublished" : "pending_unpublished",
      requested_at: new Date().toISOString(),
      unpublish_expires_at: isAdmin
        ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        : undefined,
    };

    // Proses request
    const { data: createdRequest, error: createError } =
      await mod.createUnpublishRequest(request, supabase);
    if (createError || !createdRequest || !createdRequest.request_id) {
      // console.log("🚀 ~ createError:", createError);
      return mapSupabaseError(
        createError,
        "Failed to create unpublish request"
      );
    }
    if (isAdmin) {
      const review: UnpublishReviewDetail = {
        source_request_id: createdRequest.request_id!,
        source_novel_id: novelId,
        reviewed_by_id: userId!,
        status: "approved_unpublished",
        created_at: new Date().toISOString(),
        comment: validatedData.reason || "Admin unpublished novel",
      };

      const { error: reviewError } = await mod.createUnpublishReview(
        review,
        supabase
      );
      if (reviewError) {
        return mapSupabaseError(
          reviewError,
          "Failed to create unpublish review"
        );
      }

      const novelUpdates = {
        is_published_to_app: false,
        last_updated: new Date().toISOString(),
      };
      const { error: updateNovelError } = await mod.updateNovel(
        novelId,
        novelUpdates,
        supabase
      );
      if (updateNovelError) {
        return mapSupabaseError(updateNovelError, "Failed to unpublish novel");
      }

      // console.log(
      //   `Notify purchased users: Novel unpublished: ${validatedData.reason}`
      // );
      return {
        message: "Novel unpublished successfully by admin",
        payload: {
          data: createdRequest,
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }
    if (!hasTransactions) {
      const review: UnpublishReviewDetail = {
        // review_id: 0,
        source_request_id: createdRequest.request_id!,
        source_novel_id: novelId,
        reviewed_by_id: userId!,
        status: "approved_unpublished",
        created_at: new Date().toISOString(),
        comment: "Your request has automatically been approved.",
      };

      const { error: reviewError } = await mod.createUnpublishReview(
        review,
        supabase
      );
      if (reviewError) {
        // console.log("🚀 ~ reviewError:", reviewError);
        return mapSupabaseError(
          reviewError,
          "Failed to create unpublish review"
        );
      }

      const updates = {
        status: "processed_unpublished" as UnpublishNovelResponse["status"],
        unpublish_expires_at: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000
        ).toISOString(),
      };
      // console.log("🚀 ~ updates:", updates);

      const { error: updateRequestError } = await mod.updateUnpublishRequest(
        createdRequest.request_id!,
        updates,
        supabase
      );
      if (updateRequestError) {
        // console.log("🚀 ~ updateRequestError:", updateRequestError);
        return mapSupabaseError(
          updateRequestError,
          "Failed to update unpublish request"
        );
      }

      const novelUpdates = {
        is_published_to_app: false,
        last_updated: new Date().toISOString(),
      };
      const { error: updateNovelError } = await mod.updateNovel(
        novelId,
        novelUpdates,
        supabase
      );
      if (updateNovelError) {
        // console.log("🚀 ~ updateNovelError:", updateNovelError);
        return mapSupabaseError(updateNovelError, "Failed to unpublish novel");
      }

      // TODO: Implement notifyPurchasedUsers
      // console.log(
      //   `Notify purchased users: Novel unpublished: ${validatedData.reason}`
      // );
      return {
        message: "Unpublish request created successfully",
        payload: {
          data: { ...createdRequest, status: updates.status },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    return {
      message: "Unpublish request created successfully",
      payload: {
        data: createdRequest,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to create unpublish request");
  }
};

export const approveOrRejectUnpublish = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  requestId: number,
  data: ApproveUnpublishRequest
): Promise<APIResponse<UnpublishNovelResponse | null>> => {
  try {
    const validatedData = ApproveUnpublishRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session?.user.user_id;

    if (!userId) return MISSING_SESSION as APIResponse<null>;
    // Validasi admin
    if (session.user.role !== "admin") {
      return {
        message:
          "Unauthorized: only admins can approve or reject unpublish requests",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "role" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Cek request
    const { data: request, error: requestError } =
      await mod.getUnpublishRequestById(requestId, supabase);
    if (requestError || !request) {
      return mapSupabaseError(requestError, "Unpublish request not found");
    }
    if (request.status !== "pending_unpublished") {
      return {
        message: "Unpublish request is not pending",
        payload: {
          data: null,
          errors: [{ message: "Not pending", field: "status" }],
        },
        status: "error",
        status_code: 400,
      };
    }
    if (request.requested_by_id === userId) {
      return {
        message: "Cannot approve own unpublish request",
        payload: {
          data: null,
          errors: [{ message: "Own request", field: "user_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const review: UnpublishReviewDetail = {
      review_id: 0,
      source_request_id: requestId,
      source_novel_id: request.source_novel_id,
      reviewed_by_id: userId,
      status: validatedData.action,
      comment: validatedData.comment,
      created_at: new Date().toISOString(),
    };

    const { error: reviewError } = await mod.createUnpublishReview(
      review,
      supabase
    );
    if (reviewError) {
      return mapSupabaseError(reviewError, "Failed to create unpublish review");
    }

    const updates: Record<string, any> = { status: "processed_unpublished" };
    if (validatedData.action === "approved_unpublished") {
      updates.unpublish_expires_at = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ).toISOString();
      const novelUpdates = {
        is_published_to_app: false,
        last_updated: new Date().toISOString(),
      };
      const { error: novelError } = await mod.updateNovel(
        request.source_novel_id,
        novelUpdates,
        supabase
      );
      if (novelError) {
        return mapSupabaseError(novelError, "Failed to unpublish novel");
      }
      // TODO: Implement notifyPurchasedUsers
      // console.log(
      //   `Notify purchased users: Novel unpublished: ${request.reason}`
      // );
    }

    const { error: updateError } = await mod.updateUnpublishRequest(
      requestId,
      updates,
      supabase
    );
    if (updateError) {
      return mapSupabaseError(
        updateError,
        "Failed to update unpublish request"
      );
    }

    // TODO: Implement notifyUser
    // console.log(
    //   `Notify user ${request.requested_by_id}: Unpublish request ${validatedData.action}: ${validatedData.comment}`
    // );

    return {
      message: "Unpublish request processed successfully",
      payload: {
        data: {
          ...request,
          status: "processed_unpublished",
          unpublish_expires_at: updates.unpublish_expires_at,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to process unpublish request");
  }
};

export const republishNovel = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  novelId: number,
  data: RepublishNovelRequest
): Promise<APIResponse<UnpublishNovelResponse | null>> => {
  try {
    const validatedData = RepublishNovelRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    const isAdmin = session.user.role === "admin";
    if (!userId) return MISSING_SESSION as APIResponse<null>;
    // Validasi novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novelId,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }
    if (novel.is_published_to_app) {
      return {
        message: "Novel is already published",
        payload: {
          data: null,
          errors: [{ message: "Already published", field: "novel_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const { data: shouldBeReAttempt } = await (
      await supabase
    ).rpc("should_be_reattempt", {
      novel_id: novelId,
    });

    if (shouldBeReAttempt) {
      return {
        message: `This novel Chapters has changes, please re-attempt to republish it again`,
        payload: {
          data: null,
          errors: [{ message: "Unpublished chapters", field: "novel_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    if (!isAdmin) {
      const ownershipError = await validateOwnership(
        novel,
        session,
        mod,
        supabase
      );
      if (ownershipError) return ownershipError;
    }

    const { data: review, error: reviewError } =
      await mod.getLatestApprovedReviewByNovelID(novelId, supabase);

    if (reviewError || !review) {
      return mapSupabaseError(
        reviewError,
        "This novel has no Submission Approved Review!"
      );
    }

    if (review.status !== "approved_unpublished") {
      return {
        message: "No active unpublish request found",
        payload: {
          data: null,
          errors: [{ message: "No active request", field: "novel_id" }],
        },
        status: "error",
        status_code: 400,
      };
    }
    const newRequest: UnpublishNovelResponse = {
      source_novel_id: novelId,
      source_parent_request_id: review?.source_request_id,
      requested_by_id: userId,
      reason: validatedData.reason,
      status: "republished_unpublished",
      requested_at: new Date().toISOString(),
    };

    const { data: createdRequest, error: createError } =
      await mod.createUnpublishRequest(newRequest, supabase);
    if (createError || !createdRequest) {
      // console.log("🚀 ~ createError:", createError);
      return mapSupabaseError(
        createError,
        "Failed to create republish request"
      );
    }

    const novelUpdates = {
      is_published_to_app: true,
      last_updated: new Date().toISOString(),
    };
    const { error: updateNovelError } = await mod.updateNovel(
      novelId,
      novelUpdates,
      supabase
    );
    if (updateNovelError) {
      // console.log("🚀 ~ updateNovelError:", updateNovelError);
      return mapSupabaseError(updateNovelError, "Failed to republish novel");
    }

    // TODO: Implement notifyPurchasedUsers
    // console.log(
    //   `Notify purchased users: Novel republished: ${validatedData.reason}`
    // );

    return {
      message: "Novel republished successfully",
      payload: {
        data: createdRequest,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to republish novel");
  }
};

// export const republishChapters = async (
//   ck: ReturnType<typeof cookies>,
//   session: Session,
//   novelId: number,
//   data: { reason: string; unpublish_chapters: number[] }
// ): Promise<APIResponse<UnpublishNovelResponse | null>> => {
//   try {
//     const validatedData = ChapterUnpublishRequestSchema.parse(data);
//     console.log("🚀 ~ validatedData:", validatedData);
//     const supabase = createClientWitoutCookies(ck);
//     const mod = newNovelModules();
//     const userId = session.user.user_id;
//     const isAdmin = session.user.role === "admin";
//     if (!userId) {
//       return {
//         message: "Missing session",
//         payload: { data: null, errors: [] },
//         status: "error",
//         status_code: 401,
//       };
//     }

//     // Validasi novel
//     const { data: novel, error: novelError } = await mod.findNovelByID(
//       novelId,
//       supabase
//     );
//     if (novelError || !novel) {
//       return mapSupabaseError(novelError, "Novel not found");
//     }

//     // Validasi chapters
//     const { data: chapters, error: chapterError } = await mod.findChaptersByIds(
//       novelId,
//       validatedData.unpublish_chapters,
//       supabase
//     );
//     if (chapterError || !chapters) {
//       return mapSupabaseError(chapterError, "One or more chapters not found");
//     }

//     if (!isAdmin) {
//       const ownershipError = await validateOwnership(
//         novel,
//         session,
//         mod,
//         supabase
//       );
//       if (ownershipError) return ownershipError;
//     }
//     //PERBAIKI REPUBLISH CHAPTERSS!
//     const { data: review, error: reviewError } =
//       await mod.getLatestApprovedReviewByNovelID(novelId, supabase);
//     if (reviewError || !review) {
//       console.log("🚀 ~ reviewError:", reviewError);
//       return mapSupabaseError(reviewError, "Failed to check unpublish request");
//     }

//     if (review.status !== "approved_unpublished") {
//       return {
//         message: "No active unpublish request found",
//         payload: {
//           data: null,
//           errors: [{ message: "No active request", field: "novel_id" }],
//         },
//         status: "error",
//         status_code: 400,
//       };
//     }

//     const newRequest: UnpublishNovelResponse = {
//       source_novel_id: novelId,
//       source_parent_request_id: review?.source_request_id,
//       requested_by_id: userId,
//       reason: `${validatedData.reason} (Chapters: ${validatedData.unpublish_chapters.join(", ")})`,
//       status: "republished_unpublished",
//       requested_at: new Date().toISOString(),
//     };

//     const { data: createdRequest, error: createError } =
//       await mod.createUnpublishRequest(newRequest, supabase);
//     if (createError || !createdRequest) {
//       console.error("Create republish request error:", createError);
//       return mapSupabaseError(
//         createError,
//         "Failed to create republish request"
//       );
//     }

//     const { error: updateChaptersError } = await mod.updateChapters(
//       validatedData.unpublish_chapters,
//       { is_published: true, updated_at: new Date().toISOString() },
//       supabase
//     );
//     if (updateChaptersError) {
//       console.error("Update chapters error:", updateChaptersError);
//       return mapSupabaseError(
//         updateChaptersError,
//         "Failed to republish chapters"
//       );
//     }

//     console.log(
//       `Notify purchased users: Chapters republished: ${validatedData.reason}`
//     );
//     return {
//       message: "Chapters republished successfully",
//       payload: { data: createdRequest, errors: [] },
//       status: "success",
//       status_code: 200,
//     };
//   } catch (err: any) {
//     console.error("Republish chapters error:", err);
//     return mapSupabaseError(err, "Failed to republish chapters");
//   }
// };
export const processExpiredUnpublishRequests = async (
  ck: ReturnType<typeof cookies>
): Promise<APIResponse<null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();

    const { data: requests, error: requestError } =
      await mod.getExpiredUnpublishRequests(supabase);
    if (requestError) {
      return mapSupabaseError(
        requestError,
        "Failed to get expired unpublish requests"
      );
    }

    if (!requests || requests.length === 0) {
      return {
        message: "No expired unpublish requests found",
        payload: { data: null, errors: [] },
        status: "success",
        status_code: 200,
      };
    }

    for (const request of requests) {
      const newRequest: UnpublishNovelResponse = {
        request_id: 0,
        source_novel_id: request.source_novel_id,
        source_parent_request_id: request.request_id,
        requested_by_id: request.requested_by_id,
        reason: "Expired unpublish request",
        status: "republished_unpublished",
        requested_at: new Date().toISOString(),
      };

      const { error: createError } = await mod.createUnpublishRequest(
        newRequest,
        supabase
      );
      if (createError) {
        console.error(
          `Failed to create republish request for ${request.request_id}: ${createError.message}`
        );
        continue;
      }

      const novelUpdates = {
        is_published_to_app: true,
        last_updated: new Date().toISOString(),
      };
      const { error: updateError } = await mod.updateNovel(
        request.source_novel_id,
        novelUpdates,
        supabase
      );
      if (updateError) {
        console.error(
          `Failed to republish novel ${request.source_novel_id}: ${updateError.message}`
        );
        continue;
      }

      // TODO: Implement notifyPurchasedUsers
      console.log(
        `Notify purchased users: Novel republished due to expiration for novel ${request.source_novel_id}`
      );
    }

    return {
      message: "Expired unpublish requests processed successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(
      err,
      "Failed to process expired unpublish requests"
    );
  }
};

export const getUnpublishHistory = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  data: GetUnpublishHistoryRequest
): Promise<APIResponse<UnpublishHistoryResponse[] | null>> => {
  try {
    const validatedData = GetUnpublishHistoryRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session?.user?.user_id;
    if (!session && !userId) {
      return MISSING_SESSION as APIResponse<null>;
    }
    // Validasi novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      validatedData.novel_id,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validasi kepemilikan
    const ownershipError = await validateOwnership(
      novel,
      session,
      mod,
      supabase
    );
    console.log("REQUEST ON UNPUBLISHED HISTORY CALLED");

    if (ownershipError) return ownershipError;

    // Ambil history
    const { data: history, error: historyError } =
      await mod.getUnpublishHistory(
        validatedData.novel_id,
        validatedData.next_id || 0,
        validatedData.limit + 1,
        supabase
      );
    if (historyError || !history) {
      console.log("🚀 ~ historyError:", historyError);
      return mapSupabaseError(
        historyError,
        "Failed to fetch unpublish history"
      );
    }

    const hasNext = history.length > validatedData.limit;
    const finalHistory = hasNext
      ? history.slice(0, validatedData.limit)
      : history;
    const nextId = hasNext
      ? finalHistory[finalHistory.length - 1].request_id
      : undefined;

    const pagination: CursorPagination = {
      has_next: hasNext,
      next_id: nextId ? nextId : null,
      limit: validatedData.limit,
    };

    return {
      message: "Unpublish history fetched successfully",
      payload: {
        data: finalHistory,
        errors: [],
        pagination,
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to fetch unpublish history");
  }
};

export const createChapter = async (
  ck: ReturnType<typeof cookies>,
  novelId: number,
  data: CreateChapterRequest,
  session: Session
): Promise<APIResponse<ChapterResponse | null>> => {
  try {
    const mod = newNovelModules();
    const validatedData = CreateChapterRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);

    const { data: novel, error: novelError } = await mod.findNovelByID(
      novelId,
      supabase
    );

    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validate ownership or team membership
    if (novel.is_collaborative && novel.source_team_id) {
      const { data: member, error: memberError } = await (await supabase)
        .from("team_members")
        .select("role")
        .eq("source_team_id", novel.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .single();
      if (memberError || !member) {
        return mapSupabaseError(memberError, "User is not a team member");
      }

      if (member.role !== "writer" && member.role !== "editor") {
        return {
          message: "Only writer or editor can create chapters",
          payload: {
            data: null,
            errors: [
              {
                message: "Only writer or editor can create chapters",
                field: "role",
              },
            ],
          },
          status: "error",
          status_code: 403,
        };
      }
    } else if (novel.source_creator_id !== session.user.user_id) {
      return {
        message: "User is not the novel creator",
        payload: {
          data: null,
          errors: [
            {
              message: "User is not the novel creator",
              field: "source_creator_id",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Check publish and approval status
    const { data: isNeverApproved, error: rpcError } = await (
      await supabase
    ).rpc("is_novel_never_approved", { novel_id: novel.novel_id });
    if (rpcError) {
      console.error("RPC Error:", rpcError);
      return mapSupabaseError(
        rpcError,
        "Failed to check novel approval status"
      );
    }

    // Parse EditorJS content to get title
    let title: string;
    try {
      const parsed = parserHeader(validatedData.content);
      if (parsed.length !== 1) {
        return {
          message: "Exactly one header block is required",
          payload: {
            data: null,
            errors: [
              {
                message: "Exactly one header block is required",
                field: "content",
              },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }
      title = parsed[0].data.text;
    } catch (err) {
      return {
        message: "Invalid EditorJS JSON",
        payload: {
          data: null,
          errors: [{ message: "Invalid EditorJS JSON", field: "content" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    const { data: existingTitles, error: titleError } =
      await mod.isExistingNewChapterTitle(novelId, title, supabase);
    if (titleError) {
      return mapSupabaseError(titleError, "Failed to check title uniqueness");
    }
    if (existingTitles && existingTitles.length > 0) {
      return {
        message: "Chapter title already exists in this novel",
        payload: {
          data: null,
          errors: [
            {
              message: "Chapter title already exists in this novel",
              field: "title",
            },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    if (novel.is_published_to_app || !isNeverApproved) {
      // Check for existing active draft with action_type = create
      // const { data: existingDraft, error: existingDraftError } = await (
      //   await supabase
      // )
      //   .from("chapter_drafts")
      //   .select("*")
      //   .eq("source_novel_id", novelId)
      //   .eq("action_type", "create")
      //   .eq("is_active", true)
      //   .eq("status", "pending")
      //   .single();

      // if (existingDraftError && existingDraftError.code !== "PGRST116") {
      //   return mapSupabaseError(
      //     existingDraftError,
      //     "Failed to check existing drafts"
      //   );
      // }

      const draftData = {
        source_novel_id: novelId,
        created_by_id: session.user.user_id,
        action_type: "create",
        title: title,
        content: validatedData.content,
        word_count: validatedData.word_count,
        paragraph_count: validatedData.paragraph_count,
        status: "pending",
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // let draft;
      // if (existingDraft) {
      //   // Update existing active draft
      //   const { data: updatedDraft, error: updateDraftError } = await (
      //     await supabase
      //   )
      //     .from("chapter_drafts")
      //     .update(draftData)
      //     .eq("draft_id", existingDraft.draft_id)
      //     .select()
      //     .single();
      //   if (updateDraftError || !updatedDraft) {
      //     return mapSupabaseError(
      //       updateDraftError,
      //       "Failed to update chapter draft"
      //     );
      //   }
      //   draft = updatedDraft;
      // } else {
      // Create new draft
      const { data: newDraft, error: newDraftError } = await (await supabase)
        .from("chapter_drafts")
        .insert(draftData)
        .select()
        .single();
      if (newDraftError || !newDraft) {
        return mapSupabaseError(
          newDraftError,
          "Failed to create chapter draft"
        );
      }
      // draft = newDraft;
      // }

      return {
        message: "Chapter creation request submitted for review",
        payload: {
          data: {
            chapter_id: newDraft.draft_id, // No chapter_id for new drafts
            source_novel_id: newDraft.source_novel_id,
            title: newDraft.title,
            content: newDraft.content,
            word_count: newDraft.word_count,
            paragraph_count: newDraft.paragraph_count,
            created_at: newDraft.created_at,
            updated_at: newDraft.updated_at,
            is_published: false,
          },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    // Insert chapter for unpublished and never-approved novels
    const chapterData = {
      source_novel_id: novelId,
      title: title,
      content: validatedData.content,
      word_count: validatedData.word_count,
      paragraph_count: validatedData.paragraph_count,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_published: false,
    };

    const { data: chapter, error: chapterError } = await (await supabase)
      .from("chapters")
      .insert(chapterData)
      .select()
      .single();
    if (chapterError || !chapter) {
      return mapSupabaseError(chapterError, "Failed to create chapter");
    }

    // Update novel's total_chapters and total_words
    const updatedWords =
      novel.total_chapters === 0
        ? validatedData.word_count
        : novel.total_words + validatedData.word_count;
    const novelUpdates = {
      total_chapters: novel.total_chapters + 1,
      total_words: updatedWords,
      last_updated: new Date().toISOString(),
    };
    const { error: novelUpdateError } = await (await supabase)
      .from("novels")
      .update(novelUpdates)
      .eq("novel_id", novelId);
    if (novelUpdateError) {
      return mapSupabaseError(novelUpdateError, "Failed to update novel");
    }

    return {
      message: "Chapter created successfully",
      payload: {
        data: {
          chapter_id: chapter.chapter_id,
          source_novel_id: chapter.source_novel_id,
          title: chapter.title,
          content: chapter.content,
          word_count: chapter.word_count,
          paragraph_count: chapter.paragraph_count,
          created_at: chapter.created_at,
          is_published: chapter.is_published,
          updated_at: chapter.updated_at,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to create chapter");
  }
};

export const compareChapterDrafts = async (
  ck: ReturnType<typeof cookies>,
  draftId: number,
  session: Session
): Promise<APIResponse<any | null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);

    // Ambil draf chapter
    const { data: draft, error: draftError } = await (
      await supabase
    )
      .from("chapter_drafts")
      .select(
        `
        *,
        chapters (
          title,
          content,
          word_count,
          paragraph_count
        )
      `
      )
      .eq("draft_id", draftId)
      .single();

    if (draftError || !draft) {
      return mapSupabaseError(draftError, "Draf chapter tidak ditemukan");
    }

    // Periksa izin pengguna
    const { data: novel, error: novelError } = await (await supabase)
      .from("novels")
      .select("source_creator_id, is_collaborative, source_team_id")
      .eq("novel_id", draft.source_novel_id)
      .single();
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel tidak ditemukan");
    }

    let hasPermission = false;
    if (novel.is_collaborative && novel.source_team_id) {
      const { data: member, error: memberError } = await (await supabase)
        .from("team_members")
        .select("role")
        .eq("source_team_id", novel.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .single();
      if (
        !memberError &&
        member &&
        (member.role === "editor" || member.role === "leader")
      ) {
        hasPermission = true;
      }
    } else if (novel.source_creator_id === session.user.user_id) {
      hasPermission = true;
    }

    if (!hasPermission) {
      return {
        message: "Pengguna tidak memiliki izin untuk melihat perubahan",
        payload: {
          data: null,
          errors: [
            {
              message: "Pengguna tidak memiliki izin untuk melihat perubahan",
              field: "permission",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Bandingkan konten asli dan yang diusulkan
    const differences: { field: string; original: any; proposed: any }[] = [];

    if (draft.action_type === "update") {
      if (draft.original_title !== draft.title) {
        differences.push({
          field: "title",
          original: draft.original_title,
          proposed: draft.title,
        });
      }
      if (draft.original_content !== draft.content) {
        differences.push({
          field: "content",
          original: JSON.parse(draft.original_content || "{}"),
          proposed: JSON.parse(draft.content || "{}"),
        });
      }
      if (draft.original_word_count !== draft.word_count) {
        differences.push({
          field: "word_count",
          original: draft.original_word_count,
          proposed: draft.word_count,
        });
      }
      if (draft.original_paragraph_count !== draft.paragraph_count) {
        differences.push({
          field: "paragraph_count",
          original: draft.original_paragraph_count,
          proposed: draft.paragraph_count,
        });
      }
    } else if (draft.action_type === "delete") {
      differences.push({
        field: "chapter",
        original: {
          title: draft.original_title,
          content: JSON.parse(draft.original_content || "{}"),
          word_count: draft.original_word_count,
          paragraph_count: draft.original_paragraph_count,
        },
        proposed: null,
      });
    } else if (draft.action_type === "create") {
      differences.push({
        field: "chapter",
        original: null,
        proposed: {
          title: draft.title,
          content: JSON.parse(draft.content || "{}"),
          word_count: draft.word_count,
          paragraph_count: draft.paragraph_count,
        },
      });
    }

    return {
      message: "Perubahan berhasil diambil",
      payload: {
        data: {
          draft_id: draft.draft_id,
          action_type: draft.action_type,
          status: draft.status,
          created_at: draft.created_at,
          differences,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Gagal membandingkan perubahan");
  }
};

export async function getLastSubmission(
  novel_id: number,
  cook: CookiesInstance
): Promise<APIResponse<SubmissionResponse | null>> {
  try {
    const novelMod = newNovelModules();
    const supabase = createClientWitoutCookies(cook);
    const { data, error } = await novelMod.findLatestSubmisssion(
      novel_id,
      supabase
    );

    if (error || !data) {
      return mapSupabaseError(error, "Failed to get Last Submission ");
    }
    return {
      message: "Submission retrieved successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to get Last Submission ");
  }
}
