import { Session } from "next-auth";
import {
  ApproveUnpublishRequest,
  ChapterListRequest,
  ChapterResponse,
  CreateChapterRequest,
  CreateNovelRequest,
  CreateNovelResponse,
  DraftHistoryResponse,
  GenreResponse,
  GetGenresPaginatedRequest,
  GetGenresRequest,
  GetMainGenresPaginatedRequest,
  GetNovelsRequest,
  GetUnpublishHistoryRequest,
  MainGenres,
  NovelDetailResponse,
  RepublishNovelRequest,
  ReSubmitNovelRequest,
  ReSubmitNovelResponse,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
  SearchNovelRequest,
  SubmissionHistoryResponse,
  SubmissionResponse,
  SubmitNovelRequest,
  SubmitNovelResponse,
  UnpublishHistoryResponse,
  UnpublishNovelRequest,
  UnpublishNovelResponse,
  UnpublishReviewDetail,
  UpdateChapterRequest,
  UpdateNovelRequest,
  UpdateNovelResponse,
} from "../dtos/novel-dto";
import { NovelRepository } from "../interface/novel-interface";
import { APIResponse } from "@/src/types/api";
import {
  getNovels as getNovelRest,
  getGenres as getGenresRest,
  createNovel as createNovelRest,
  createChapter as createChapterRest,
  updateChapter as updateChapterRest,
  deleteChapter as deleteChapterRest,
  deleteNovel as deleteNovelRest,
  updateNovel as updateNovelRest,
  getNovelDetail as getNovelDetailRest,
  submitNovel as submitNovelRest,
  reviewSubmission as reviewSubmissionRest,
  reSubmitNovel as reSubmitNovelRest,
  getChapters as getChaptersRest,
  searchNovels as searchNovelsRest,
  getSubmissionHistory as getSubmissionHistoryRest,

  // Unpublished Services
  approveOrRejectUnpublishRequest as approveOrRejectUnpublishRequestRest,
  republishNovel as republishNovelRest,
  getUnpublishHistory as getUnpublishHistoryRest,
  unpublishNovel as unpublishNovelRest,
} from "../services/server/novel-service";
import {
  getNovels as getNovelsSupabaseServerAction,
  getGenres as getGenresSupabaseServerAction,
  createNovel as CreateNovelSupabaseServerAction,
  createChapter as createChapterSupabaseServerAction,
  deleteNovel as deleteNovelSupabaseServerAction,
  updateNovel as updateNovelSupabaseServerAction,
  getChapters as getChaptersSupabaseServerAction,
  getNovelDetail as getNovelDetailSupabaseServerAction,
  searchNovels as searchNovelsSupabaseServerAction,
  getSubmissionHistory as getSubmissionHistorySupabaseServerAction,
  processExpiredUnpublishRequests as processExpiredUnpublishRequestSupabaseServerAction,
  getGenresPaginated as getGenresPaginatedSupabaseServerAction,
  getMainGenresPaginated as getMainGenresPaginatedSupabaseServerAction,
  approveOrRejectUnpublish as approveOrRejectUnpublishSupabaseServerAction,
  republishNovel as republishNovelSupabaseServerAction,
  getUnpublishHistory as getUnpublishHistorySupabaseServerAction,
  requestUnpublishNovel as unpublishNovelSupabaseServerAction,
  getMainGenres as getMainGenresSupabase,
  getLastSubmission as getLastSubmissionSupabaseServerAction,
} from "../services/server/novel-supabase-service";
import { withCache } from "@/src/utils/withCache";
import { cookies as ck } from "next/headers";
import { CookiesInstance, SupabaseServerInstance } from "@/src/types";
import { MODE } from "../config/config";
import { PostgrestError } from "@supabase/supabase-js";
import {
  deleteChapter as deleteChapterSupabaseServerAction,
  updateChapter as updateChapterSupabaseServerAction,
} from "@/src/lib/services/server/chapter-supabase-service";
import {
  submitNovel as submitNovelSupabaseServerAction,
  reSubmitNovel as reSubmitNovelSupabaseServerAction,
  getLastSubmissionAndDrafts as getLastSubmissionAndDraftsSupabaseServerAction,
  reviewSubmissionNewFeatures as reviewSubmissionSupabaseServerAction,
} from "../services/server/submission-supabase-services";

import {
  republishChapters as republishhChaptersSupabaseServerAction,
  unpublishChapters as unpublishChaptersSupabaseServerAction,
} from "@/src/lib/services/server/published-supabase-service";
// repositories/RestNovelRepository.ts
export class RestNovelRepository implements NovelRepository {
  getLastSubmission(
    novel_id: number,
    cook: CookiesInstance
  ): Promise<APIResponse<SubmissionResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getLastSubmissionAndDrafts(
    cookies: CookiesInstance,
    session: Session,
    novel_id: number
  ): Promise<APIResponse<DraftHistoryResponse | null>> {
    throw new Error("Method not implemented.");
  }
  unpublishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    throw new Error("Method not implemented.");
  }
  republishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getMainGenresPaginated(
    ck: CookiesInstance,
    data: GetMainGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<MainGenres[] | null>> {
    throw new Error("Method not implemented.");
  }
  getGenresPaginated(
    ck: CookiesInstance,
    data: GetGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse[] | null>> {
    throw new Error("Method not implemented.");
  }
  getMainGenres(
    cookies: CookiesInstance
  ): Promise<APIResponse<MainGenres[] | null>> {
    throw new Error("Method not implemented.");
  }
  /*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Unpublish a novel.
   * @param cookies
   * @param novel_id
   * @param payload
   * @param session
   * @returns
   */

  /*******  7a15f3a5-2f1f-4827-8335-f65581b7d359  *******/
  async unpublishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: UnpublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return await unpublishNovelRest(novel_id, payload, session.accessToken!);
  }
  async republishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: RepublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return await republishNovelRest(novel_id, payload, session.accessToken!);
  }
  async approveOrRejectUnpublishRequest(
    cookies: CookiesInstance,
    request_id: number,
    payload: ApproveUnpublishRequest,
    session: Session
  ): Promise<APIResponse<null | UnpublishNovelResponse>> {
    return await approveOrRejectUnpublishRequestRest(
      request_id,
      payload,
      session.accessToken!
    );
  }
  async getUnpublishHistory(
    cookies: CookiesInstance,
    session: Session,
    payload: GetUnpublishHistoryRequest
  ): Promise<APIResponse<UnpublishHistoryResponse[] | null>> {
    return await getUnpublishHistoryRest(payload, session.accessToken!);
  }

  reviewSubmission(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReviewSubmissionRequest,
    session: Session
  ): Promise<APIResponse<ReviewSubmissionResponse | null>> {
    return reviewSubmissionRest(novel_id, data, session.accessToken!);
  }
  reSubmitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReSubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<ReSubmitNovelResponse | null>> {
    return reSubmitNovelRest(novel_id, data, session.accessToken!);
  }
  submitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: SubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<SubmitNovelResponse | null>> {
    return submitNovelRest(novel_id, data, session.accessToken!);
  }
  getSubmissiomHistory(
    cookies: CookiesInstance,
    novel_id: number,
    session: Session,
    query: { next_id?: number; limit?: number }
  ): Promise<APIResponse<SubmissionHistoryResponse[] | null>> {
    return getSubmissionHistoryRest(novel_id, session.accessToken!, query);
  }
  async searchNovels(
    cookies: ReturnType<typeof ck>,
    data: SearchNovelRequest,
    token: Session,
    cache: RequestCache,
    cacheTags?: string[]
  ): Promise<APIResponse<NovelDetailResponse[] | null>> {
    return searchNovelsRest(data, token.accessToken!, cache, cacheTags);
  }
  async deleteNovel(
    cookies: ReturnType<typeof ck>,
    novel_id: NovelDetailResponse["novel_id"],
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteNovelRest(novel_id, session.accessToken!);
  }
  async updateNovel(
    cookies: ReturnType<typeof ck>,
    novel_id: number,
    data: UpdateNovelRequest,
    session: Session
  ): Promise<APIResponse<UpdateNovelResponse | null>> {
    return await updateNovelRest(novel_id, data, session.accessToken!);
  }
  async getNovelDetail(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    withChapters: boolean,
    token: Session
  ): Promise<APIResponse<NovelDetailResponse | null>> {
    return await getNovelDetailRest(novelId, withChapters, token.accessToken!);
  }
  async createChapter(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    data: CreateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>> {
    return await createChapterRest(novelId, data, session.accessToken!);
  }
  async deleteChapter(
    cookies: ReturnType<typeof ck>,
    novel_id: number,
    chapter_id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteChapterRest(novel_id, chapter_id, session.accessToken!);
  }
  async updateChapter(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    chapterId: number,
    data: UpdateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>> {
    return await updateChapterRest(
      novelId,
      chapterId,
      data,
      session.accessToken!
    );
  }
  async createNovel(
    cookies: ReturnType<typeof ck>,
    data: CreateNovelRequest,
    session: Session
  ): Promise<APIResponse<CreateNovelResponse | null>> {
    return await createNovelRest(data, session.accessToken!);
  }
  async getNovels(
    cookies: ReturnType<typeof ck>,
    data: GetNovelsRequest,
    session: Session,
    cache: RequestCache,
    cacheTags?: string[]
  ) {
    return await getNovelRest(data, session.accessToken!, cache, cacheTags);
  }

  async getGenres(
    cookies: ReturnType<typeof ck>,

    data: GetGenresRequest,
    session: Session
  ) {
    return await getGenresRest(data, session.accessToken!);
  }

  async getChapters(
    cookies: ReturnType<typeof ck>,
    novel_id: number,
    data: ChapterListRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse[] | null>> {
    return await getChaptersRest(novel_id, data, session.accessToken!);
  }
}

export class SupabaseNovelRepository implements NovelRepository {
  async getLastSubmission(
    novel_id: number,
    cook: CookiesInstance
  ): Promise<APIResponse<SubmissionResponse | null>> {
    return await getLastSubmissionSupabaseServerAction(novel_id, cook);
  }
  async getLastSubmissionAndDrafts(
    cookies: CookiesInstance,
    session: Session,
    novel_id: number
  ): Promise<APIResponse<DraftHistoryResponse | null>> {
    return await getLastSubmissionAndDraftsSupabaseServerAction(
      cookies,
      novel_id,
      session
    );
  }
  async unpublishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return await unpublishChaptersSupabaseServerAction(
      cookies,
      session,
      novel_id,
      payload
    );
  }
  async republishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return await republishhChaptersSupabaseServerAction(
      cookies,
      session,
      novel_id,
      payload
    );
  }
  async getMainGenresPaginated(
    ck: CookiesInstance,
    data: GetMainGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<MainGenres[] | null>> {
    return await getMainGenresPaginatedSupabaseServerAction(ck, data, session);
  }
  async getGenresPaginated(
    ck: CookiesInstance,
    data: GetGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse[] | null>> {
    return await getGenresPaginatedSupabaseServerAction(ck, data, session);
  }
  async getMainGenres(
    cookies: CookiesInstance
  ): Promise<APIResponse<MainGenres[] | null>> {
    return withCache(
      () => getMainGenresSupabase(cookies),
      ["main-genres"],
      ["main-genres"]
    );
  }
  async approveOrRejectUnpublishRequest(
    cookies: CookiesInstance,
    request_id: number,
    payload: ApproveUnpublishRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return await approveOrRejectUnpublishSupabaseServerAction(
      cookies,
      session,
      request_id,
      payload
    );
  }
  async reviewSubmission(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReviewSubmissionRequest,
    session: Session
  ): Promise<APIResponse<ReviewSubmissionResponse | null>> {
    return await reviewSubmissionSupabaseServerAction(
      cookies,
      novel_id,
      data,
      session
    );
  }
  async reSubmitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReSubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<ReSubmitNovelResponse | null>> {
    return await reSubmitNovelSupabaseServerAction(
      cookies,
      novel_id,
      data,
      session
    );
  }
  async submitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: SubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<SubmitNovelResponse | null>> {
    return await submitNovelSupabaseServerAction(
      cookies,
      novel_id,
      data,
      session
    );
  }
  async getSubmissiomHistory(
    cookies: CookiesInstance,
    novel_id: number,
    session: Session,
    query: { next_id?: number; limit?: number }
  ): Promise<APIResponse<SubmissionHistoryResponse[] | null>> {
    return await getSubmissionHistorySupabaseServerAction(
      cookies,
      novel_id,
      session,
      query
    );
  }

  async getGenres(
    cookies: ReturnType<typeof ck>,

    data: GetGenresRequest,
    session: Session
  ) {
    return withCache(
      () => getGenresSupabaseServerAction(cookies, data, session),
      ["genres"],
      ["genres"]
    );
  }
  async deleteNovel(
    cookies: ReturnType<typeof ck>,
    novel_id: NovelDetailResponse["novel_id"],
    session: Session
  ): Promise<APIResponse<null>> {
    return deleteNovelSupabaseServerAction(cookies, { novel_id }, session);
  }
  async updateNovel(
    cookies: ReturnType<typeof ck>,
    novel_id: number,
    data: UpdateNovelRequest,
    session: Session
  ): Promise<APIResponse<UpdateNovelResponse | null>> {
    return await updateNovelSupabaseServerAction(
      cookies,
      data,
      session,
      novel_id
    );
  }
  async getNovelDetail(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    withChapters: boolean,
    token: Session
  ): Promise<APIResponse<NovelDetailResponse | null>> {
    // return withCache(
    //   () =>
    //     getNovelDetailSupabaseServerAction(
    //       cookies,
    //       novelId,
    //       withChapters,
    //       token
    //     ),
    //   [`novel-${novelId}`],
    //   [`novel-${novelId}`]
    // );

    // const cacheFN = unstable_cache(
    //   () =>
    //     getNovelDetailSupabaseServerAction(
    //       cookies,
    //       novelId,
    //       withChapters,
    //       token
    //     ),
    //   [`novel-${novelId}`],
    //   {
    //     tags: [`novel-${novelId}`],
    //   }
    // );

    // return cacheFN();
    return await getNovelDetailSupabaseServerAction(
      cookies,
      novelId,
      withChapters,
      token
    );
  }
  async getNovels(
    cookies: ReturnType<typeof ck>,
    data: GetNovelsRequest,
    session: Session,
    cache: RequestCache,
    cacheTags?: string[]
  ): Promise<APIResponse<NovelDetailResponse[] | null>> {
    // return withCache(
    //   () => getNovelsSupabaseServerAction(cookies, data, session),
    //   ["novels"],
    //   ["novels_dynamic"]
    // );

    return await getNovelsSupabaseServerAction(cookies, data, session);
  }

  async searchNovels(
    cookies: ReturnType<typeof ck>,
    data: SearchNovelRequest,
    session: Session
  ): Promise<APIResponse<NovelDetailResponse[] | null>> {
    return await searchNovelsSupabaseServerAction(cookies, data, session);
    // return withCache(
    //   () => searchNovelsSupabaseServerAction(cookies, data, session),
    //   ["novels", `search_${data.title || "all"}`],
    //   ["novels_search"]
    // );
  }

  // repositories/RestNovelRepository.ts
  async createNovel(
    cookies: ReturnType<typeof ck>,
    data: CreateNovelRequest,
    session: Session
  ): Promise<APIResponse<CreateNovelResponse | null>> {
    return await CreateNovelSupabaseServerAction(cookies, data, session);
  }
  async createChapter(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    data: CreateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>> {
    return await createChapterSupabaseServerAction(
      cookies,
      novelId,
      data,
      session
    );
  }

  async updateChapter(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    chapterId: number,
    data: UpdateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>> {
    return await updateChapterSupabaseServerAction(
      cookies,
      novelId,
      chapterId,
      data,
      session
    );
  }

  async deleteChapter(
    cookies: ReturnType<typeof ck>,
    novelId: number,
    chapterId: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return deleteChapterSupabaseServerAction(
      cookies,
      novelId,
      chapterId,
      session
    );
  }
  async getChapters(
    cookies: ReturnType<typeof ck>,
    novel_id: number,
    data: ChapterListRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse[] | null>> {
    // return withCache(
    //   () => getChaptersSupabaseServerAction(cookies, novel_id, data, session),
    //   [`${novel_id}/chapters/list`],
    //   [`${novel_id}/chapters/list`]
    // );

    return await getChaptersSupabaseServerAction(
      cookies,
      novel_id,
      data,
      session
    );
  }

  async unpublishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: UnpublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return unpublishNovelSupabaseServerAction(
      cookies,
      session,
      novel_id,
      payload
    );
  }

  async approveOrRejectUnpublish(
    cookies: CookiesInstance,
    session: Session,
    requestId: number,
    data: ApproveUnpublishRequest
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return approveOrRejectUnpublishSupabaseServerAction(
      cookies,
      session,
      requestId,
      data
    );
  }

  async republishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: RepublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>> {
    return republishNovelSupabaseServerAction(
      cookies,
      session,
      novel_id,
      payload
    );
  }

  async processExpiredUnpublishRequests(
    cookies: CookiesInstance
  ): Promise<APIResponse<null>> {
    return processExpiredUnpublishRequestSupabaseServerAction(cookies);
  }
  // pagination: CursorPagination;
  async getUnpublishHistory(
    cookies: CookiesInstance,
    session: Session,
    data: GetUnpublishHistoryRequest
  ): Promise<APIResponse<UnpublishHistoryResponse[] | null>> {
    // return withCache(
    //   () => getUnpublishHistorySupabaseServerAction(cookies, session, data),
    //   ["unpublish_history", `novel_${data.novel_id}_next_${data.next_id || 0}`],
    //   ["unpublish_history"]
    // );

    return await getUnpublishHistorySupabaseServerAction(
      cookies,
      session,
      data
    );
  }
}

export function newNovelRepository(): NovelRepository {
  if (MODE === "supabase") return new SupabaseNovelRepository();
  return new RestNovelRepository();
}
