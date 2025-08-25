"use server";
import {
  CreateNovelRequest,
  CreateNovelResponse,
  SubmitNovelRequest,
  SubmitNovelResponse,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
  UpdateNovelRequest,
  UpdateNovelResponse,
  CreateChapterRequest,
  ChapterResponse,
  UpdateChapterRequest,
  ReSubmitNovelRequest,
  ReSubmitNovelResponse,
  NovelDetailResponse,
  GetNovelsRequest,
  ChapterListRequest,
  UpdateGenreRequest,
  CreateGenreRequest,
  GenreResponse,
  GetGenresRequest,
  SubmissionHistoryResponse,
  SearchNovelRequest,
  ApproveUnpublishRequest,
  GetUnpublishHistoryRequest,
  RepublishNovelRequest,
  UnpublishHistoryResponse,
  UnpublishNovelRequest,
  UnpublishNovelResponse,
} from "@/src/lib/dtos/novel-dto";
import { apiFetch, handleZodError } from "./config-service";
import {
  CreateNovelRequestSchema,
  SubmitNovelRequestSchema,
  ChapterListRequestSchema,
  CreateChapterRequestSchema,
  GetNovelsRequestSchema,
  ReSubmitNovelRequestSchema,
  ReviewSubmissionRequestSchema,
  UpdateChapterRequestSchema,
  UpdateNovelRequestSchema,
  UpdateGenreRequestSchema,
  CreateGenreRequestSchema,
  GetGenresRequestSchema,
  DeleteNovelRequestSchema,
  DeleteChapterRequestSchema,
  SearchNovelsRequestSchema,
  ApproveUnpublishRequestSchema,
  GetUnpublishHistoryRequestSchema,
  RepublishNovelRequestSchema,
  UnpublishNovelRequestSchema,
} from "../../validations/novel-validation";
import { revalidateTag } from "next/cache";
import { APIResponse } from "@/src/types/api";
import { defaultText } from "@/src/utils/text";
const API_BASE_URL = defaultText(
  process.env.NEXT_PUBLIC_BASE_API_URL as string,
  ""
);
// Create Novel
async function createNovel(
  data: CreateNovelRequest,
  token: string
): Promise<APIResponse<CreateNovelResponse | null>> {
  try {
    const validatedData = CreateNovelRequestSchema.parse(data);
    return await apiFetch<CreateNovelResponse>(
      "/novels",
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<CreateNovelResponse>(error);
  }
}
async function deleteNovel(
  novel_id: NovelDetailResponse["novel_id"],
  acces_token: string
): Promise<APIResponse<null>> {
  try {
    console.log("DELETE NOVEL", novel_id, acces_token);
    const validatedData = DeleteNovelRequestSchema.parse({
      novel_id,
      acces_token,
    });
    console.log("DELETE NOVEL", validatedData);
    return await apiFetch<null>(
      `/novels/${validatedData.novel_id}`,
      "DELETE",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${validatedData.acces_token}`,
      },
      undefined
    );
  } catch (error) {
    return handleZodError<null>(error);
  }
}

// Submit Novel
async function submitNovel(
  novelId: number,
  data: SubmitNovelRequest,
  token: string
): Promise<APIResponse<SubmitNovelResponse | null>> {
  try {
    const validatedData = SubmitNovelRequestSchema.parse(data);
    return await apiFetch<SubmitNovelResponse>(
      `/novels/${novelId}/submissions`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<SubmitNovelResponse>(error);
  }
}

// Review Submission
async function reviewSubmission(
  submissionId: number,
  data: ReviewSubmissionRequest,
  token: string
): Promise<APIResponse<ReviewSubmissionResponse | null>> {
  try {
    // const validatedData = ReviewSubmissionRequestSchema.parse(data);
    return await apiFetch<ReviewSubmissionResponse>(
      `/submissions/${submissionId}/reviews`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      data
    );
  } catch (error) {
    return handleZodError<ReviewSubmissionResponse>(error);
  }
}

// Update Novel
async function updateNovel(
  novelId: number,
  data: UpdateNovelRequest,
  token: string
): Promise<APIResponse<UpdateNovelResponse | null>> {
  try {
    const validatedData = UpdateNovelRequestSchema.parse(data);
    const resp = await apiFetch<UpdateNovelResponse>(
      `/novels/${novelId}`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["update-novel"]
    );
    if (resp.status_code === 200) {
      revalidateTag(`novels-detail-${novelId}`);
    }
    return resp;
  } catch (error) {
    return handleZodError<UpdateNovelResponse>(error);
  }
}

// Create Chapter
async function createChapter(
  novelId: number,
  data: CreateChapterRequest,
  token: string
): Promise<APIResponse<ChapterResponse | null>> {
  try {
    const validatedData = CreateChapterRequestSchema.parse(data);
    const resp = await apiFetch<ChapterResponse>(
      `/novels/${novelId}/chapters`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["chapter-create"]
    );
    // if (resp.status_code === 201) {
    //   revalidateTag("novels-self");
    // }
    return resp;
  } catch (error) {
    return handleZodError<ChapterResponse>(error);
  }
}

// Update Chapter
async function updateChapter(
  novelId: number,
  chapterId: number,
  data: UpdateChapterRequest,
  token: string
): Promise<APIResponse<ChapterResponse | null>> {
  try {
    const validatedData = UpdateChapterRequestSchema.parse(data);
    const resp = await apiFetch<ChapterResponse>(
      `/novels/chapters/${chapterId}`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["chapter-update"]
    );
    // if (resp.status_code === 200) {
    //   console.log(
    //     "revalidateTag",
    //     `nNOVELLLLL LISTTTTTTTTTTTTTTTTTTTTTTTTTTTTT`
    //   );
    //   revalidateTag(`novels-self`);
    // }
    return resp;
  } catch (error) {
    return handleZodError<ChapterResponse>(error);
  }
}
async function deleteChapter(
  novel_id: number,
  chapter_id: number,
  token: string
): Promise<APIResponse<null>> {
  try {
    const validatedData = DeleteChapterRequestSchema.parse({ chapter_id });
    console.log(" validatedData", validatedData);
    const resp = await apiFetch<null>(
      `/novels/chapters/${validatedData.chapter_id}`,
      "DELETE",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "no-cache",
      ["chapter-delete"]
    );
    // if (resp.status_code === 200) {
    //   revalidateTag("novels-self");
    // }
    return resp;
  } catch (error) {
    return handleZodError<null>(error);
  }
}

// ReSubmit Novel
async function reSubmitNovel(
  novelId: number,
  data: ReSubmitNovelRequest,
  token: string
): Promise<APIResponse<ReSubmitNovelResponse | null>> {
  try {
    const validatedData = ReSubmitNovelRequestSchema.parse(data);
    return await apiFetch<ReSubmitNovelResponse>(
      `/submissions/${novelId}/resubmissions`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<ReSubmitNovelResponse>(error);
  }
}

// Get Novel Detail
async function getNovelDetail(
  novelId: number,
  withChapters: boolean,
  token: string
): Promise<APIResponse<NovelDetailResponse | null>> {
  try {
    return await apiFetch<NovelDetailResponse>(
      `/novels/${novelId}`,
      "GET",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      undefined,
      { with_chapters: withChapters },
      "default",
      [`novels-detail-${novelId}`] // Cache tag
    );
  } catch (error) {
    return handleZodError<NovelDetailResponse>(error);
  }
}

// Get Novels
async function getNovels(
  data: GetNovelsRequest,
  token: string,
  cache: RequestCache,
  cacheTags?: string[]
): Promise<APIResponse<NovelDetailResponse[] | null>> {
  try {
    const validatedData = GetNovelsRequestSchema.parse(data);

    const resp = await fetch(`${API_BASE_URL}/novels/list`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(validatedData),
      cache,
      next: {
        tags: cacheTags,
      },
    });
    return await resp.json();
  } catch (error) {
    return handleZodError<NovelDetailResponse[]>(error);
  }
}
async function searchNovels(
  data: SearchNovelRequest,
  token: string,
  cache: RequestCache,
  cacheTags?: string[]
): Promise<APIResponse<NovelDetailResponse[] | null>> {
  try {
    const validatedData = SearchNovelsRequestSchema.parse(data);

    const resp = await fetch(`${API_BASE_URL}/novels/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(validatedData),
      cache,
      next: {
        tags: cacheTags,
      },
    });
    return await resp.json();
  } catch (error) {
    return handleZodError<NovelDetailResponse[]>(error);
  }
}

// Get Chapters
async function getChapters(
  novel_id: number,
  data: ChapterListRequest,
  token: string
): Promise<APIResponse<ChapterResponse[] | null>> {
  try {
    const validatedData = ChapterListRequestSchema.parse({
      ...data,
      novel_id,
    });

    const resp = await fetch(
      `${API_BASE_URL}/novels/${validatedData.novel_id}/chapters/list`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          page: validatedData.page,
          limit: validatedData.limit,
        }),
        cache: "no-cache",
        // next: {
        //   tags: [`${validatedData.novel_id}/chapters/list`],
        // },
      }
    );
    return await resp.json();
  } catch (error) {
    return handleZodError<ChapterResponse[]>(error);
  }
}

export async function getSubmissionHistory(
  novelId: number,
  token: string,
  query: { next_id?: number; limit?: number } = {}
): Promise<APIResponse<SubmissionHistoryResponse[] | null>> {
  try {
    // Validate input
    if (!Number.isInteger(novelId) || novelId <= 0) {
      throw new Error("Invalid novel ID");
    }

    // Prepare query parameters
    const queryParams: Record<string, string | string> = {};
    if (query.next_id !== undefined)
      queryParams.next_id = query.next_id.toString();
    if (query.limit !== undefined)
      queryParams.limit = Math.max(1, query.limit).toString();

    // Fetch data
    return await apiFetch<SubmissionHistoryResponse[]>(
      `/novels/${novelId}/submissions`,
      "GET",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      undefined,
      queryParams
    );

    // Validate response with Zod
  } catch (error) {
    return handleZodError<null>(error);
  }
}
async function createGenre(
  data: CreateGenreRequest,
  token: string
): Promise<APIResponse<GenreResponse | null>> {
  try {
    const validatedData = CreateGenreRequestSchema.parse(data);
    const resp = await apiFetch<GenreResponse>(
      "/novels/genres",
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["genre-create"]
    );
    if (resp.status_code === 201) {
      revalidateTag("genres");
    }
    return resp;
  } catch (error) {
    return handleZodError<GenreResponse>(error);
  }
}

// Update Genre
async function updateGenre(
  genreId: number,
  data: UpdateGenreRequest,
  token: string
): Promise<APIResponse<GenreResponse | null>> {
  try {
    const validatedData = UpdateGenreRequestSchema.parse(data);
    const resp = await apiFetch<GenreResponse>(
      `/novels/genres/${genreId}`,
      "PATCH",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["update-update"]
    );
    if (resp.status_code === 200) {
      revalidateTag("genres");
    }
    return resp;
  } catch (error) {
    return handleZodError<GenreResponse>(error);
  }
}
async function getGenres(
  data: GetGenresRequest,
  token: string
): Promise<APIResponse<GenreResponse[] | null>> {
  try {
    const validatedData = GetGenresRequestSchema.parse(data);

    const resp = await fetch(`${API_BASE_URL}/novels/genres/list`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(validatedData),
      cache: "default",
      next: {
        tags: ["genres"],
      },
    });

    return await resp.json();
  } catch (error) {
    console.log("ERROR FROM CATCH", error);
    return handleZodError<GenreResponse[]>(error);
  }
}

// Delete Genre
async function deleteGenre(
  genreId: number,
  token: string
): Promise<APIResponse<null>> {
  try {
    const resp = await apiFetch<null>(
      `/novels/genres/${genreId}`,
      "DELETE",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "no-cache",
      ["genre-delete"]
    );
    if (resp.status_code === 200) {
      revalidateTag("genres");
    }

    return resp;
  } catch (error) {
    return handleZodError<null>(error);
  }
}

//UNPUBLISHED MODULES
export async function unpublishNovel(
  novel_id: number,
  payload: UnpublishNovelRequest,
  access_token: string
): Promise<APIResponse<UnpublishNovelResponse | null>> {
  try {
    const validatedPayload = UnpublishNovelRequestSchema.parse(payload);

    return await apiFetch<UnpublishNovelResponse>(
      `/novels/${novel_id}/unpublish`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${access_token}`,
      },
      validatedPayload
    );
  } catch (error) {
    return handleZodError<UnpublishNovelResponse>(error);
  }
}

export async function approveOrRejectUnpublishRequest(
  request_id: number,
  payload: ApproveUnpublishRequest,
  access_token: string
): Promise<APIResponse<null>> {
  try {
    const validatedPayload = ApproveUnpublishRequestSchema.parse(payload);

    return await apiFetch<null>(
      `/novels/unpublish/${request_id}/review`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${access_token}`,
      },
      validatedPayload
    );
  } catch (error) {
    return handleZodError<null>(error);
  }
}

export async function republishNovel(
  novel_id: number,
  payload: RepublishNovelRequest,
  access_token: string
): Promise<APIResponse<null | UnpublishNovelResponse>> {
  try {
    const validatedPayload = RepublishNovelRequestSchema.parse(payload);

    return await apiFetch<null | UnpublishNovelResponse>(
      `/novels/${novel_id}/republish`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${access_token}`,
      },
      validatedPayload
    );
  } catch (error) {
    return handleZodError<null>(error);
  }
}

export async function getUnpublishHistory(
  payload: GetUnpublishHistoryRequest,
  access_token: string
): Promise<APIResponse<UnpublishHistoryResponse[] | null>> {
  try {
    const validatedPayload = GetUnpublishHistoryRequestSchema.parse(payload);
    const query = new URLSearchParams();

    if (validatedPayload.next_id !== undefined) {
      query.set("next_id", validatedPayload.next_id.toString());
    }
    query.set("limit", validatedPayload.limit.toString());

    return await apiFetch<UnpublishHistoryResponse[]>(
      `/novels/${validatedPayload.novel_id}/unpublish/history?${query.toString()}`,
      "GET",
      {
        Authorization: `Bearer ${access_token}`,
      },
      undefined
    );
  } catch (error) {
    return handleZodError<UnpublishHistoryResponse[]>(error);
  }
}

export {
  createNovel,
  updateNovel,
  createChapter,
  updateChapter,
  reSubmitNovel,
  getNovelDetail,
  getNovels,
  getChapters,
  createGenre,
  updateGenre,
  deleteGenre,
  getGenres,
  deleteNovel,
  deleteChapter,
  submitNovel,
  reviewSubmission,
  searchNovels,
};
