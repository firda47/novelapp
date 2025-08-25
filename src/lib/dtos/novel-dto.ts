import { ReviewStatus, SubmissionStatus } from "@/src/types/novel";

import {
  ChapterDraftResponseSchema,
  CustomSchaduleChapterSchema,
  DraftHistoryResponseSchema,
  GetGenresPaginatedRequestSchema,
  GetMainGenresRequestSchema,
  NovelDraftResponseSchema,
  ReviewSubmissionRequestSchema,
  SearchNovelsRequestSchema,
} from "@/src/lib/validations/novel-validation";
import { z } from "zod";
import {
  convertToEditorJS,
  normalizeTextPreserveLeadingSpaces,
  validateContentType,
} from "@/src/utils/editor-js";

export interface ErrorDetail {
  field: string;
  message: string;
}
export interface PublishScheduleSummary {
  schedule_summary_id: number;
  source_submission_id: number;
  source_novel_id: number;
  interval_type: "daily" | "weekly";
  total_chapters: number;
  remaining_chapters: number;
  status: "active" | "completed" | "cancelled";
  start_date: string; // ISO timestamp format
  end_date: string; // ISO timestamp format
  publish_notes: string | null;
  created_at: string; // ISO timestamp format
  updated_at: string; // ISO timestamp format
}

export interface LogoutResponse {
  message: string;
}

// Novel Service Types
export interface CreateNovelRequest {
  title: string;
  pen_name: string;
  country_code: string;
  novel_status: "ongoing" | "completed";
  description?: string;
  cover?: string;
  audio_synopsis?: string;
  rate_age?: number;
  gender_target: "male" | "female" | "neutral";
  is_collaborative: boolean;
  source_team_id?: number;
  genres: number[];
  main_genre_id: number;
}

export interface CreateNovelResponse {
  novel_id: number;
  title: string;
  pen_name: string;
  country_code: string;
  submission_status: string;
  source_main_genre_id: number;
}

export interface SubmitNovelRequest {
  submission_notes?: string;
  chapter_order?: number[];
}

export interface SubmitNovelResponse {
  submission_id: number;
  novel_id: number;
  submission_status: string;
}

// export interface ReviewSubmissionRequest {
//   status: ReviewStatus;
//   notes?: string;
//   audio_synopsis?: string;
//   chapter_coins?: ChapterCoin[];
// }
export type ReviewSubmissionRequest = z.infer<
  typeof ReviewSubmissionRequestSchema
>;
export type CustomSchaduleChapterRequest = z.infer<
  typeof CustomSchaduleChapterSchema
>;
export interface ChapterCoin {
  chapter_id: number;
  coins: number;
  title?: string;
  created_at?: string;
  chapter_audio?: string | null;
}

export interface ReviewSubmissionResponse {
  review_id: number;
  submission_id: number;
  novel_id: number;
  submission_status: SubmissionStatus;
  submitted_at: string;
  schadules_chapter_ids?: number[];
}

export interface UpdateNovelRequest {
  [key: string]: any;
  title?: string;
  pen_name?: string;
  novel_status?: "ongoing" | "completed";
  description?: string;
  cover?: string;
  audio_synopsis?: string;
  rate_age?: number;
  gender_target?: "male" | "female" | "neutral";
  is_collaborative?: boolean;
  source_team_id?: number;
  genres?: number[];
  country_code?: string;
  main_genre_id?: number;
}
export type ChapterPublishedShadule = {
  schedule_id: number; // bigserial
  source_submission_id: number; // bigint
  source_chapter_id: number; // bigint
  source_novel_id: number; // bigint
  scheduled_publish_at: Date; // timestamp with time zone
  status: "pending" | "published" | "cancelled"; // VARCHAR(20) with CHECK constraint
  created_at: Date; // timestamp with time zone
  updated_at: Date; // timestamp with time zone
  publish_notes?: string; // text, nullable
};
export interface UpdateNovelResponse {
  novel_id: number;
  title: string;
  description: string;
  cover?: string;
  rate_age: number;
  gender_target: string;
  submission_status: string;
}

export interface CreateChapterRequest {
  content: string;
  word_count: number;
  paragraph_count: number;
}

export interface ChapterResponse {
  chapter_id: number;
  source_novel_id?: number;
  title: string; //Header For EDITOR JS
  content: string; //Field Editor JS
  word_count: number;
  paragraph_count: number;
  created_at: string; //Created AT FIR TIME DI EDITORE JS
  updated_at: string;
  is_published: boolean;
}

export interface UpdateChapterRequest {
  content: string;
  word_count: number;
  paragraph_count: number;
}

export interface ReSubmitNovelRequest {
  submission_notes: string;
  chapter_order?: number[];
}

export interface ReSubmitNovelResponse {
  submission_id: number;
  novel_id: number;
  submission_status: string;
}
export interface ChapterWorkSpaceResponse {
  id: number;
  title: string;
  content: string; // Stringified Editor.js JSON
  word_count: number;
  paragraph_count: number;
  created_at: string;
  updated_at: string;
  path: string;
  is_published: boolean;
}
export function mapChapterToWorkspace(
  chapter: ChapterResponse,
  sourceNovelId: number
): ChapterWorkSpaceResponse {
  return {
    id: chapter.chapter_id,
    title: chapter.title,
    content:
      validateContentType(chapter.content) === "editorjs"
        ? chapter.content
        : convertToEditorJS(chapter), // diasumsikan sudah berupa JSON string Editor.js
    word_count: chapter.word_count,
    paragraph_count: chapter.paragraph_count,
    created_at: chapter.created_at,
    updated_at: chapter.updated_at,
    path: `/work-space/novel/${sourceNovelId}/chapter/${chapter.chapter_id}/edit`,

    is_published: chapter?.is_published ?? false,
  };
}

export type NovelSummary = {
  source_novel_id: number; // bigint in PostgreSQL maps to number in TypeScript
  total_views: number; // bigint in PostgreSQL maps to number in TypeScript
  total_transactions: number; // bigint in PostgreSQL maps to number in TypeScript
  total_coins: number; // bigint in PostgreSQL maps to number in TypeScript
  total_earnings: number; // bigint in PostgreSQL maps to number in TypeScript
  last_updated: string | null; // timestamp with time zone maps to string in TypeScript (ISO 8601 format)
  created_at: string | null; // timestamp with time zone maps to string in TypeScript (ISO 8601 format)
};
export type NovelChangeField = keyof Pick<
  NovelDetailResponse,
  | "title"
  | "description"
  | "cover"
  | "audio_synopsis"
  | "pen_name"
  | "rate_age"
  | "gender_target"
>;

export type GenreSummary = {
  id: number;
  name: string;
};

export type GenreChange = {
  added?: GenreSummary[];
  removed?: GenreSummary[];
};

export type MainGenreChange = {
  old: GenreSummary;
  new: GenreSummary;
};

export type SummaryNovelChanges = {
  novel_changes: Partial<
    Record<
      NovelChangeField,
      { old: string | number | null; new: string | number | null }
    > & {
      source_main_genre?: MainGenreChange;
      genres?: GenreChange;
    }
  >;
  chapter_changes: {
    counts: {
      create: number;
      update: number;
      delete: number;
    };
    drafts: ChapterDraftResponse[];
  };
};

export interface NovelDetailResponse {
  novel_id: number;
  title: string;
  cover?: string;
  description: string;
  status: "ongoing" | "completed";
  audio_synopsis?: string;
  source_creator_id: number;
  rate_age?: number;
  gender_target: string;
  country_code: string;
  pen_name: string;
  is_collaborative: boolean;
  source_team_id?: number;
  submission_status: SubmissionStatus;
  is_published_to_app: boolean;
  total_chapters: number;
  total_comments: number;
  genres: GenreResponse[];
  chapters?: ChapterDetail[];
  total_views: number;
  total_purchases: number;
  created_at: string;
  total_words: number;
  source_main_genre_id: number;
  publication_date?: string;
  // For Mobile
  total_coins?: number;
  is_creator?: boolean;
  updated_at?: string;
  comments?: CommentDetailResponse[];
  last_reading?: ChapterLastReadedResponse;
  has_commented?: boolean;
  should_reattempt?: boolean;
  summary_changes?: SummaryNovelChanges;
  active_schadule_sumary?: PublishScheduleSummary;
}
export interface ReviewDetail {
  review_id: number;
  status: ReviewStatus;
  notes: string | null;
  created_at: string;
}

export interface SubmissionHistoryResponse {
  submission_id: number;
  source_novel_id: number;
  submission_notes: string | null;
  submission_status: SubmissionStatus;
  submitted_at: string;
  reviews: ReviewDetail[];
}
// export type ChapterDraftResponse = z.infer<typeof ChapterDraftResponseSchema>;
// export type NovelDraftResponse = z.infer<typeof NovelDraftResponseSchema>;
// export type DraftHistoryResponse = z.infer<typeof DraftHistoryResponseSchema>;

export type ChapterDraftResponse = {
  draft_id: number;
  source_chapter_id: number | null;
  source_novel_id: number;
  created_by_id: number;
  action_type: "create" | "update" | "delete";
  title: string | null;
  content: string | null;
  word_count: number | null;
  paragraph_count: number | null;
  original_data: ChapterResponse | null; // JSONB field, type as any
  is_active: boolean;
  status: "pending" | "approved" | "rejected";
  created_at: string; // datetime
  updated_at: string; // datetime
  reviewed_by_id: number | null;
  review_comments: string | null;
  source_submission_id: number | null;
};

export type NovelDraftResponse = {
  draft_id: number;
  source_novel_id: number;
  created_by_id: number;
  title: string | null;
  description: string | null;
  cover: string | null;
  audio_synopsis: string | null;
  pen_name: string | null;
  rate_age: number | null;
  gender_target: "male" | "female" | "all" | null;
  source_main_genre_id: number | null;
  genres: string[] | null; // as genres name
  original_data: NovelDetailResponse | null; // JSONB field, type as any
  is_active: boolean;
  status: "pending" | "approved" | "rejected";
  created_at: string; // datetime
  updated_at: string; // datetime
  reviewed_by_id: number | null;
  review_comments: string | null;
  source_submission_id: number | null;
};

export type DraftHistoryResponse = {
  submission: SubmissionResponse;
  summary_changes: SummaryNovelChanges;
};

export interface MainGenres {
  main_genre_id: number;
  name: string;
  gender: "male" | "female" | "neutral";
  country_code: string;
}
export interface GenreResponse {
  genre_id: number;
  name: string;
  gender: "male" | "female" | "neutral";
  country_code: string;
}

export interface ChapterDetail {
  chapter_id: number;
  created_at: string;
  chapter_title: string;
  coins: number;
  is_published: boolean;
  chapter_audio?: string;
}

export interface GetNovelsRequest {
  fields: string[];
  filters: Filter[];

  sort_by?:
    | "created_at"
    | "updated_at"
    | "bookmarks_count"
    | "bookmarks_count_desc"
    | "total_comments"
    | "total_comments_desc"
    | "popularity_desc"
    | "total_views_desc";
  scope: "is_self" | "public";
  page?: number;
  limit?: number;
  without_pagination?: boolean;
}

export type SearchNovelRequest = z.infer<typeof SearchNovelsRequestSchema>;
export interface Filter {
  field:
    | "bookmarks_count"
    | "country_code"
    | "genre_id"
    | "total_comments"
    | "publication_date"
    | "rate_age"
    | "total_chapters"
    | "total_words"
    | "total_views"
    | "title"
    | "submission_status"
    | "is_published_to_app"
    | "is_short";
  op: "equal" | "gt" | "gte" | "lt" | "lte" | "in";
  value?: any;
}

export interface ChapterListRequest {
  page: number;
  limit: number;
}
export interface GetGenresRequest {
  country_code?: string;
  page: number;
  limit: number;
}

export type GetGenresPaginatedRequest = z.infer<
  typeof GetGenresPaginatedRequestSchema
>;
export type GetMainGenresPaginatedRequest = z.infer<
  typeof GetMainGenresRequestSchema
>;

export interface CreateGenreRequest {
  name: string;
  gender: "male" | "female" | "neutral";
  country_code: string;
}

export interface UpdateGenreRequest {
  name?: string;
  gender?: "male" | "female" | "neutral";
  country_code?: string;
}

export interface CommentDetailResponse {
  comment_id: string;
  comment_text: string;
  rating: number | null;
  created_at: string;
  updated_at: string;
  likes_count: number;
  comment_count: number;
  user: {
    user_id: number;
    display_name: string;
    photo_url: string | null;
  };
}

export interface ChapterLastReadedResponse {
  chapter_id: number;
  title: string;
  chapter_number: number;
}

export interface SubmissionResponse {
  submission_id: number;
  source_novel_id: number;
  submission_status: "approved" | "rejected" | "in_review";
  submitted_at: string;
  submission_notes: string;
  source_parent_submission_id?: number;
  source_submitted_by_id?: number;
  chapter_order?: number[];
}

// Interfaces
export interface UnpublishNovelRequest {
  reason: string;
}
export type AdminActionType = "republish" | "unpublish";
export type ActionTargetType = "novel" | "chapters";

export interface PublishedRequestType {
  unpublish_chapters?: number[] | undefined;
  novel_id: number;
  action: AdminActionType;
  type: "novel" | "chapters";
  reason: string;
}
export interface ApproveUnpublishRequest {
  action: "approved_unpublished" | "rejected_unpublished";
  comment?: string;
}

export interface RepublishNovelRequest {
  reason: string;
}

export interface GetUnpublishHistoryRequest {
  novel_id: number;
  next_id?: number;
  limit: number;
}

export interface UnpublishNovelResponse {
  request_id?: number;
  source_novel_id: number;
  requested_by_id: number;
  reason: string;
  status:
    | "pending_unpublished"
    | "approved_unpublished"
    | "rejected_unpublished"
    | "processed_unpublished"
    | "republished_unpublished";
  requested_at: string;
  unpublish_expires_at?: string;
  source_parent_request_id?: number;
}

export interface UnpublishReviewDetail {
  review_id?: number;
  status:
    | "pending_unpublished"
    | "approved_unpublished"
    | "rejected_unpublished"
    | "processed_unpublished"
    | "republished_unpublished";
  comment?: string;
  created_at: string;
  reviewed_by_id: number;
  source_request_id: number;
  source_novel_id: number;
}

export interface UnpublishHistoryResponse {
  request_id: number;
  source_novel_id: number;
  requested_by_id: number;
  reason: string;
  status:
    | "pending_unpublished"
    | "approved_unpublished"
    | "rejected_unpublished"
    | "processed_unpublished"
    | "republished_unpublished";
  requested_at: string;
  unpublish_expires_at?: string;
  reviews: UnpublishReviewDetail[];
}
