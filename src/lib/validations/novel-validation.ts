import { z } from "zod";

const MAX_WORDS = 6000;
const SubmissionNotes = z.string();

const CreateNovelRequestSchema = z
  .object({
    title: z.string().min(3).max(200),
    pen_name: z.string().min(3).max(100),
    country_code: z.string().length(2),
    novel_status: z.enum(["ongoing", "completed"]),
    description: z.string().max(1000).optional(),
    cover: z.string().url().optional(),
    audio_synopsis: z.string().url().optional(),
    rate_age: z.number().min(0).max(18).optional(),
    gender_target: z.enum(["male", "female", "neutral"]),
    is_collaborative: z.boolean(),
    source_team_id: z.number().optional(),
    main_genre_id: z.number(),
    genres: z.array(z.number().positive()),
  })
  .refine(
    (data) =>
      !data.is_collaborative ||
      (data.is_collaborative && data.source_team_id != null),
    {
      message: "source_team_id is required if is_collaborative is true",
      path: ["source_team_id"],
    }
  );

const SubmitNovelRequestSchema = z.object({
  submission_notes: SubmissionNotes.optional(),
  chapter_order: z.array(z.number()).optional(),
});
export const ChapterUnpublishRequestSchema = z.object({
  reason: z.string().min(1, "Reason is required"),
  unpublish_chapters: z
    .array(z.number())
    .min(1, "At least one chapter ID is required"),
});
export const CustomSchaduleChapterSchema = z.object({
  chapter_id: z.number().optional(),
  custom_date: z.date().optional(),
});
const ReviewSubmissionRequestSchema = z
  .object({
    status: z.enum(["approved", "rejected"]),
    notes: z.string().optional(),
    audio_synopsis: z
      .string()
      .optional()
      .transform((val) => (val?.trim() === "" ? undefined : val))
      .refine((val) => val === undefined || /^https?:\/\//.test(val), {
        message: "Must be a valid URL",
      }),
    chapter_coins: z
      .array(
        z.object({
          chapter_id: z.number().positive(),
          coins: z.number().min(0),
          chapter_audio: z
            .string()
            .url()
            .nullable() // <- penting: izinkan null
            .optional(), // <- agar bisa tidak dikirim
        })
      )
      .optional(),
    publish_schedule: z
      .object({
        interval: z.enum(["daily", "weekly", "custom"]),

        chapter_ids: z.array(z.number().positive()).optional(),
        custom_schadules: z.array(CustomSchaduleChapterSchema).optional(),
      })
      .optional(),
  })
  .refine(
    (data) =>
      data.status !== "approved" ||
      (data.chapter_coins != null && data.chapter_coins.length > 0),
    {
      message: "chapter_coins is required if status is approved",
      path: ["chapter_coins"],
    }
  )
  .refine(
    (data) =>
      data.status !== "approved" ||
      !data.publish_schedule ||
      (data.publish_schedule &&
        data.publish_schedule.chapter_ids != null &&
        data.publish_schedule.chapter_ids.length > 0),
    {
      message: "chapter_ids is required if publish_schedule is provided",
      path: ["publish_schedule.chapter_ids"],
    }
  );

const UpdateNovelRequestSchema = z
  .object({
    title: z.string().min(3).max(200).optional(),
    pen_name: z.string().min(3).max(100).optional(),
    novel_status: z.enum(["ongoing", "completed"]).optional(),
    description: z.string().max(6000).optional(),
    cover: z.string().url().optional(),
    audio_synopsis: z.string().url().optional(),
    rate_age: z.number().min(0).max(18).optional(),
    gender_target: z.enum(["male", "female", "neutral"]).optional(),
    is_collaborative: z.boolean().optional(),
    source_team_id: z.number().optional(),
    genres: z.array(z.number().positive()).optional(),
    country_code: z.string().length(2).optional(),

    main_genre_id: z
      .union([z.string(), z.number()])
      .optional()
      .transform((val) => {
        if (val === undefined || val === null) return undefined;

        const num = typeof val === "number" ? val : Number(val);
        return isNaN(num) ? undefined : num;
      }),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
    path: [],
  });

const CreateChapterRequestSchema = z.object({
  content: z.string().min(1),
  word_count: z.number().nonnegative(),
  paragraph_count: z.number().nonnegative(),
});

const UpdateChapterRequestSchema = z.object({
  content: z.string().min(1),
  word_count: z.number().nonnegative(),
  paragraph_count: z.number().nonnegative(),
});
const DeleteChapterRequestSchema = z.object({
  chapter_id: z.number().nonnegative(),
});

const ReSubmitNovelRequestSchema = z.object({
  submission_notes: SubmissionNotes,
  chapter_order: z.array(z.number()).optional(),
});
const SearchableFields = z.enum([
  "novel_id",
  "title",
  "cover",
  "description",
  "created_at",
  "status",
  "audio_synopsis",
  "source_creator_id",
  "blur_hash_cover",
  "last_updated",
  "rate_age",
  "gender_target",
  "country_code",
  "pen_name",
  "is_collaborative",
  "source_team_id",
  "submission_status",
  "is_published_to_app",
  "publication_date",
  "total_chapters",
  "total_words",
  "total_comments",
  "bookmarks_count",
  "total_views",
  "genres",
  "is_short",
  "updated_at",
]);

const FilterableFields = z.enum([
  "bookmarks_count",
  "country_code",
  "genre_id",
  "total_comments",
  "publication_date",
  "rate_age",
  "total_chapters",
  "total_words",
  "total_views",
  "title",
  "submission_status",
  "is_published_to_app",
  "is_short",
]);

const FilterOperator = z.enum(["equal", "gt", "gte", "lt", "lte", "in"]);

const SortByOptions = z.enum([
  "created_at",
  "updated_at",
  "bookmarks_count",
  "bookmarks_count_desc",
  "total_comments",
  "total_comments_desc",
  "total_views",
  "total_views_desc",
  "popularity_desc",
  "created_at_desc",
]);

const ScopeOptions = z.enum(["is_self", "public"]);

export const SearchFilterSchema = z.array(
  z.object({
    field: FilterableFields,
    op: FilterOperator,
    value: z.any(),
  })
);

export const SearchNovelsRequestSchema = z.object({
  title: z.string().max(255).optional(),
  fuzzy: z.boolean(),
  fields: z.array(SearchableFields),
  filters: SearchFilterSchema,
  sort_by: SortByOptions.optional(),
  scope: ScopeOptions,
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
});
const GetNovelsRequestSchema = z.object({
  fields: z.array(SearchableFields),
  filters: z.array(
    z.object({
      field: FilterableFields,
      op: FilterOperator,
      value: z.any(),
    })
  ),
  sort_by: SortByOptions.optional(),
  scope: z.enum(["is_self", "public"]),
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
  without_pagination: z.boolean().optional().default(false),
});

const ChapterListRequestSchema = z.object({
  novel_id: z.number().positive(),
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
});
const GetGenresRequestSchema = z.object({
  country_code: z.string().length(2).optional(),
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
});

export const GetGenresPaginatedRequestSchema = z.object({
  name: z.string().optional(),
  gender: z.enum(["male", "female", "neutral"]).optional(),
  country_code: z.string().length(2).optional(),
  sort_by: z.enum(["name", "gender", "country_code"]).optional(),
  sort_order: z.enum(["asc", "desc"]).optional(),
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
});
export const GetMainGenresRequestSchema = z.object({
  name: z.string().optional(),
  gender: z.enum(["male", "female", "neutral"]).optional(),
  country_code: z.string().length(2).optional(),
  sort_by: z.enum(["name", "gender", "country_code"]).optional(),
  sort_order: z.enum(["asc", "desc"]).optional(),
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
});

const DeleteNovelRequestSchema = z.object({
  novel_id: z.number().positive(),
  acces_token: z.string(),
});

const CreateGenreRequestSchema = z.object({
  name: z.string().min(3).max(100),
  gender: z.enum(["male", "female", "neutral"]),
  country_code: z.string().length(2),
});

const UpdateGenreRequestSchema = z
  .object({
    name: z.string().min(3).max(100).optional(),
    gender: z.enum(["male", "female", "neutral"]).optional(),
    country_code: z.string().length(2).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
    path: [],
  });
export const CreateMainGenreRequestSchema = z.object({
  name: z.string().min(3).max(100),
  gender: z.enum(["male", "female", "neutral"]),
  country_code: z.string().length(2),
});

export const UpdateMainGenreRequestSchema = z
  .object({
    name: z.string().min(3).max(100).optional(),
    gender: z.enum(["male", "female", "neutral"]).optional(),
    country_code: z.string().length(2).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
    path: [],
  });
const ReviewDetailSchema = z.object({
  review_id: z.number().int().positive(),
  status: z.string().min(1),
  notes: z.string().nullable(),
  created_at: z.string().datetime(),
});

const SubmissionHistoryResponseSchema = z.object({
  submission_id: z.number().int().positive(),
  source_novel_id: z.number().int().positive(),
  submission_notes: z.string().nullable(),
  submission_status: z.enum([
    "submitted",
    "approved",
    "rejected",
    "pending_revision",
    "none",
    "in_review",
  ]),
  submitted_at: z.string().datetime(),
  reviews: z.array(ReviewDetailSchema),
});

export const GetUnpublishHistoryRequestSchema = z.object({
  novel_id: z.number().int().gt(0, { message: "Novel ID must be > 0" }),
  next_id: z
    .number()
    .int()
    .gte(0, { message: "Next ID must be >= 0" })
    .optional(),
  limit: z
    .number()
    .int()
    .gte(1)
    .lte(100, { message: "Limit must be between 1 and 100" }),
});

export const UnpublishNovelRequestSchema = z.object({
  reason: z
    .string()
    .min(10, { message: "Reason must be at least 10 characters" }),
});

export const ApproveUnpublishRequestSchema = z.object({
  action: z.enum(["approved_unpublished", "rejected_unpublished"], {
    message:
      "Action must be one of: approved_unpublished, rejected_unpublished",
  }),
  comment: z
    .string()
    .max(500, { message: "Comment must not exceed 500 characters" })
    .optional(),
});

export const RepublishNovelRequestSchema = z.object({
  reason: z
    .string()
    .min(10, { message: "Reason must be at least 10 characters" }),
});
const PublishedRequest = z.object({
  reason: z.string().min(10, {
    message: "Reason must be at least 10 characters long.",
  }),
  action: z.enum(["unpublish", "republish"]),
  type: z.enum(["novel", "chapters"]),
  chapters: z.array(z.number()).optional(),
});

export const ChapterDraftResponseSchema = z.object({
  draft_id: z.number().positive(),
  source_chapter_id: z.number().positive().nullable(),
  source_novel_id: z.number().positive(),
  created_by_id: z.number().positive(),
  action_type: z.enum(["create", "update", "delete"]),
  title: z.string().nullable(),
  content: z.string().nullable(),
  word_count: z.number().nullable(),
  paragraph_count: z.number().nullable(),
  original_data: z.any().nullable(), // JSONB field, type as any
  is_active: z.boolean(),
  status: z.enum(["pending", "approved", "rejected"]),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  reviewed_by_id: z.number().positive().nullable(),
  review_comments: z.string().nullable(),
  source_submission_id: z.number().positive().nullable(),
});

export const NovelDraftResponseSchema = z.object({
  draft_id: z.number().positive(),
  source_novel_id: z.number().positive(),
  created_by_id: z.number().positive(),
  title: z.string().nullable(),
  description: z.string().nullable(),
  cover: z.string().nullable(),
  audio_synopsis: z.string().nullable(),
  pen_name: z.string().nullable(),
  rate_age: z.number().nullable(),
  gender_target: z.enum(["male", "female", "all"]).nullable(),
  source_main_genre_id: z.number().positive().nullable(),
  genres: z.array(z.number()).nullable(),
  original_data: z.any().nullable(), // JSONB field, type as any
  is_active: z.boolean(),
  status: z.enum(["pending", "approved", "rejected"]),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  reviewed_by_id: z.number().positive().nullable(),
  review_comments: z.string().nullable(),
  source_submission_id: z.number().positive().nullable(),
});
export const SubmissionResponseSchema = z.object({
  submission_id: z.number().positive(),
  source_novel_id: z.number().positive(),
  submission_status: z.enum(["rejected", "in_review", "approved"]),
  submission_notes: z.string().nullable(),
  source_submitted_by_id: z.number().positive().optional(),
  submitted_at: z.string().datetime(),
  source_parent_submission_id: z.number().positive().optional(),
});
export const DraftHistoryResponseSchema = z.object({
  submission: SubmissionResponseSchema,
  novel_drafts: NovelDraftResponseSchema,
  chapter_drafts: z.array(ChapterDraftResponseSchema),
});

export {
  PublishedRequest,
  ReviewDetailSchema,
  SubmissionHistoryResponseSchema,
  CreateNovelRequestSchema,
  SubmitNovelRequestSchema,
  ReviewSubmissionRequestSchema,
  UpdateNovelRequestSchema,
  CreateChapterRequestSchema,
  UpdateChapterRequestSchema,
  ReSubmitNovelRequestSchema,
  GetNovelsRequestSchema,
  ChapterListRequestSchema,
  CreateGenreRequestSchema,
  GetGenresRequestSchema,
  UpdateGenreRequestSchema,
  DeleteNovelRequestSchema,
  DeleteChapterRequestSchema,
};
