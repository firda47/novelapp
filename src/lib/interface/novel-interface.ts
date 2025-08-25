import { Session } from "next-auth";
import {
  ApproveUnpublishRequest,
  ChapterCoin,
  ChapterDetail,
  ChapterLastReadedResponse,
  ChapterListRequest,
  ChapterResponse,
  CommentDetailResponse,
  CreateChapterRequest,
  CreateNovelRequest,
  CreateNovelResponse,
  DraftHistoryResponse,
  Filter,
  GenreResponse,
  GetGenresPaginatedRequest,
  GetGenresRequest,
  GetMainGenresPaginatedRequest,
  GetNovelsRequest,
  GetUnpublishHistoryRequest,
  MainGenres,
  NovelDetailResponse,
  NovelSummary,
  PublishScheduleSummary,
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
import { APIResponse, IPagination } from "@/src/types/api";
import { cookies as cookie } from "next/headers";
import { CookiesInstance, SupabaseServerInstance } from "@/src/types";
import { PostgrestError, PostgrestSingleResponse } from "@supabase/supabase-js";
import { TeamMemberResponse } from "../dtos/teams-dto";
import { ReviewStatus, SubmissionStatus } from "@/src/types/novel";
import { NotificationRequest } from "../dtos/notification-dto";

// interfaces/NovelRepository.ts
export interface NovelRepository {
  getLastSubmission(
    novel_id: number,
    cook: CookiesInstance
  ): Promise<APIResponse<SubmissionResponse | null>>;
  unpublishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>>;
  republishChapters(
    cookies: CookiesInstance,
    novel_id: number,
    payload: { reason: string; unpublish_chapters: number[] },
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>>;
  getNovelDetail(
    cookies: CookiesInstance,
    novelId: number,
    withChapters: boolean,
    token: Session
  ): Promise<APIResponse<NovelDetailResponse | null>>;

  getGenres(
    cookies: CookiesInstance,

    data: GetGenresRequest,
    sesssion: Session
  ): Promise<APIResponse<GenreResponse[] | null>>;
  getMainGenres(
    cookies: CookiesInstance
  ): Promise<APIResponse<MainGenres[] | null>>;
  getLastSubmissionAndDrafts(
    cookies: CookiesInstance,
    session: Session,
    novel_id: number
  ): Promise<APIResponse<DraftHistoryResponse | null>>;
  createNovel(
    cookies: CookiesInstance,

    data: CreateNovelRequest,
    session: Session
  ): Promise<APIResponse<CreateNovelResponse | null>>;

  deleteNovel(
    cookies: CookiesInstance,

    novel_id: NovelDetailResponse["novel_id"],
    session: Session
  ): Promise<APIResponse<null>>;

  updateNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: UpdateNovelRequest,
    session: Session
  ): Promise<APIResponse<UpdateNovelResponse | null>>;

  getNovels(
    cookies: CookiesInstance,

    data: GetNovelsRequest,
    session: Session,
    cache: RequestCache,
    cacheTags?: string[]
  ): Promise<APIResponse<NovelDetailResponse[] | null>>;

  createChapter(
    cookies: CookiesInstance,

    novelId: number,
    data: CreateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>>;

  deleteChapter(
    cookies: CookiesInstance,

    novel_id: number,
    chapter_id: number,
    session: Session
  ): Promise<APIResponse<null>>;
  updateChapter(
    cookies: CookiesInstance,

    novelId: number,
    chapterId: number,
    data: UpdateChapterRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse | null>>;

  getChapters(
    cookies: CookiesInstance,
    novel_id: number,
    data: ChapterListRequest,
    session: Session
  ): Promise<APIResponse<ChapterResponse[] | null>>;

  searchNovels(
    cookies: CookiesInstance,
    data: SearchNovelRequest,
    token: Session,
    cache: RequestCache,
    cacheTags?: string[]
  ): Promise<APIResponse<NovelDetailResponse[] | null>>;

  reviewSubmission(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReviewSubmissionRequest,
    session: Session
  ): Promise<APIResponse<ReviewSubmissionResponse | null>>;

  reSubmitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: ReSubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<ReSubmitNovelResponse | null>>;

  submitNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: SubmitNovelRequest,
    session: Session
  ): Promise<APIResponse<SubmitNovelResponse | null>>;

  getSubmissiomHistory(
    cookies: CookiesInstance,
    novel_id: number,
    session: Session,
    query: { next_id?: number; limit?: number }
  ): Promise<APIResponse<SubmissionHistoryResponse[] | null>>;

  // *Unpublished Modules

  updateNovel(
    cookies: CookiesInstance,
    novel_id: number,
    data: UpdateNovelRequest,
    session: Session
  ): Promise<APIResponse<UpdateNovelResponse | null>>;

  // UNPUBLISHED MODULES

  unpublishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: UnpublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>>;

  republishNovel(
    cookies: CookiesInstance,
    novel_id: number,
    payload: RepublishNovelRequest,
    session: Session
  ): Promise<APIResponse<UnpublishNovelResponse | null>>;

  /*************  ✨ Windsurf Command ⭐  *************/
  /*******  966f5bc0-12e0-4abd-bac6-f6340c0ae38c  *******/
  approveOrRejectUnpublishRequest(
    cookies: CookiesInstance,
    request_id: number,
    payload: ApproveUnpublishRequest,
    session: Session
  ): Promise<APIResponse<null | UnpublishNovelResponse>>;

  getUnpublishHistory(
    cookies: CookiesInstance,
    session: Session,
    payload: GetUnpublishHistoryRequest
  ): Promise<APIResponse<UnpublishHistoryResponse[] | null>>;

  getMainGenresPaginated(
    ck: CookiesInstance,
    data: GetMainGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<MainGenres[] | null>>;
  /*************  ✨ Windsurf Command ⭐  *************/
  /**
 * Retrieves a paginated list of genres.
 * 
 * @param ck - Instance of cookies used for the request.
 * @param data - The request data containing pagination and filter options.
 * @param session - The session information for the current user.
 * 
/*******  7a0feaa7-ac67-4adb-a4aa-7cbae749e40d  *******/
  getGenresPaginated(
    ck: CookiesInstance,
    data: GetGenresPaginatedRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse[] | null>>;
}

export interface NovelModules {
  /**
   * Create a new notification record
   * @param notification NotificationRequest to be created
   * @param supabase Supabase instance
   * @returns Promise with null data and error if any
   */
  getActiveScheduleSummaryByNovelId(
    supabase: SupabaseServerInstance,
    novel_id: number
  ): Promise<{
    data: PublishScheduleSummary | null;
    error: PostgrestError | null;
  }>;
  createNotification(
    notification: NotificationRequest,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;
  getMainGenres(
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres[] | null; error: PostgrestError | null }>;
  findGenres(
    supabase: SupabaseServerInstance
  ): Promise<{ data: GenreResponse[] | null; error: PostgrestError | null }>;

  findNovelByID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelDetailResponse | null;
    error: PostgrestError | null;
  }>;
  findNovelByIDWithGenres(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelDetailResponse | null;
    error: PostgrestError | null;
  }>;
  findTeamMember(
    team_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: TeamMemberResponse | null; error: PostgrestError | null }>;

  findChaptersByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance,
    selectedFields?: string[]
  ): Promise<{ data: ChapterResponse[] | null; error: PostgrestError | null }>;

  updateNovel(
    novel_id: number,
    updated: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  findChapterByIDAndNovelID(
    novel_id: number,
    chapter_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterResponse | null; error: PostgrestError | null }>;

  isExistingUpdateChapterTitle(
    novel_id: number,
    chapter_id: number,
    title: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { chapter_id: number }[] | null;
    error: PostgrestError | null;
  }>;

  isExistingNewChapterTitle(
    novelId: number,
    title: string,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { chapter_id: number }[] | null;
    error: PostgrestError | null;
  }>;

  findChapterCoins(
    novel_id: number,
    is_creator: boolean,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { total_coins: number } | null;
    error: PostgrestError | null;
  }>;

  findNovelComments(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: CommentDetailResponse[] | null;
    error: PostgrestError | null;
  }>;

  userHasCommentedNovel(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: boolean; error: PostgrestError | null }>;

  findLastReading(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: ChapterLastReadedResponse | null;
    error: PostgrestError | null;
  }>;

  upsertNovelHistoryViewed(
    novel_id: number,
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;
  findChaptersIDByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterDetail[] | null; error: PostgrestError | null }>;

  findNovelsDynamic(
    fields: string[],
    filters: Filter[],
    sort_by: string,
    scope: string,

    user_id: number | null,
    supabase: SupabaseServerInstance,
    page?: number,
    limit?: number
  ): Promise<{
    data: { novels: NovelDetailResponse[]; total: number } | null;
    error: PostgrestError | null;
  }>;
  findChaptersByIds(
    novelId: number,
    chapterIds: number[],
    supabase: SupabaseServerInstance
  ): Promise<
    PostgrestSingleResponse<
      {
        chapter_id: any;
        source_novel_id: any;
        is_published: any;
      }[]
    >
  >;
  updateChapters(
    chapterIds: number[],
    updates: {
      is_published: boolean;
      updated_at: string;
    },
    supabase: SupabaseServerInstance
  ): Promise<PostgrestSingleResponse<null>>;
  searchNovels(
    title: string,
    fuzzy: boolean,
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
  }>;

  countGenresByNovelId(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }>;

  countChaptersByNovelId(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: number; error: PostgrestError | null }>;

  findActiveSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: SubmissionResponse | null; error: PostgrestError | null }>;

  findPreviousSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: SubmissionResponse | null; error: PostgrestError | null }>;

  findLatestRejectedSubmission(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: SubmissionResponse | null; error: PostgrestError | null }>;

  createSubmission(
    submission: {
      source_novel_id: number;
      submission_notes: string | null;
      submission_status: SubmissionStatus;
      source_submitted_by_id: number;
      source_parent_submission_id?: number;
    },
    supabase: SupabaseServerInstance
  ): Promise<{ data: SubmissionResponse | null; error: PostgrestError | null }>;

  /**
   * Find user role by user_id
   * @param user_id id of the user
   * @param supabase Supabase instance
   * @returns Promise with user role or null if user not found
   */
  findUserByID(
    user_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: { role: string } | null; error: PostgrestError | null }>;

  findSubmissionById(
    submission_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }>;

  findChaptersCoinByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: ChapterCoin[] | null; error: PostgrestError | null }>;

  createReview(
    review: {
      source_submission_id: number;
      source_reviewer_id: number;
      status: ReviewStatus;
      notes: string | null;
    },
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { review_id: number } | null;
    error: PostgrestError | null;
  }>;

  updateSubmissionStatus(
    submission_id: number,
    status: string,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  updateChapter(
    chapter_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  updateNovelSummary(
    novel_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  findTeamMembersByTeamID(
    team_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: { source_user_id: number }[] | null;
    error: PostgrestError | null;
  }>;

  findNovelSubmissions(
    novel_id: number,
    next_id: number | undefined,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionHistoryResponse[] | null;
    error: PostgrestError | null;
  }>;

  updateChapterSummary(
    source_novel_id: number,
    chapter_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  updateNovelSummary(
    novel_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: null; error: PostgrestError | null }>;

  findNovelSubmissions(
    novel_id: number,
    next_id: number | undefined,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionHistoryResponse[] | null;
    error: PostgrestError | null;
  }>;

  findNovelSummaryByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: NovelSummary | null;
    error: PostgrestError | null;
  }>;

  getActiveUnpublishRequest(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }>;

  getUnpublishRequestById(
    request_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }>;

  getActiveUnpublishReviews(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }>;

  createUnpublishRequest(
    request: UnpublishNovelResponse,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishNovelResponse | null;
    error: PostgrestError | null;
  }>;

  createUnpublishReview(
    review: UnpublishReviewDetail,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }>;

  updateUnpublishRequest(
    request_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: null;
    error: PostgrestError | null;
  }>;

  updateNovel(
    novel_id: number,
    updates: Record<string, any>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: null;
    error: PostgrestError | null;
  }>;

  getUnpublishHistory(
    novel_id: number,
    next_id: number,
    limit: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishHistoryResponse[] | null;
    error: PostgrestError | null;
  }>;

  getExpiredUnpublishRequests(supabase: SupabaseServerInstance): Promise<{
    data: UnpublishNovelResponse[] | null;
    error: PostgrestError | null;
  }>;
  getLatestApprovedReviewByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: UnpublishReviewDetail | null;
    error: PostgrestError | null;
  }>;
  findChapterNotPublishedByNovelID(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: ChapterDetail[] | null;
    error: PostgrestError | null;
  }>;
  getGenresPaginated(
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
  }>;
  getMainGenresPaginated(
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
  }>;
  findLatestSubmisssion(
    novel_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SubmissionResponse | null;
    error: PostgrestError | null;
  }>;
  updateChapterNumbersOrdered(
    chapterMetadata: Array<{ chapter_id: number }>,
    chapterIdMap: Map<number, number>,
    novelId: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    error: PostgrestError | null;
  }>;
}
