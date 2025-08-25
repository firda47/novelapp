import { z } from "zod";
import { NovelDetailResponse } from "../dtos/novel-dto";

export const CategorySelectedNovelSchema = z.enum([
  "library_recommendation",
  "home_popular",
  "home_recommendation",
]);

export const SelectedNovelResponseSchema = z.object({
  id: z.number().positive(),
  source_novel_id: z.number().positive(),
  category_selected: CategorySelectedNovelSchema,
  country_code: z.string(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  novels: z.any().nullable(),
});

export const AddSelectedNovelRequestSchema = z.object({
  source_novel_id: z.number().positive(),
  category_selected: CategorySelectedNovelSchema,
  country_code: z.string(),
});

export const BulkAddSelectedNovelRequestSchema = z.array(
  AddSelectedNovelRequestSchema
);

export const UpdateSelectedNovelRequestSchema = z.object({
  category_selected: CategorySelectedNovelSchema,
  country_code: z.string(),
});

export const GetSelectedNovelsRequestSchema = z.object({
  category: CategorySelectedNovelSchema.optional(),
  country_code: z.string().nullable().optional(),
  page: z.number().positive().optional().default(1),
  limit: z.number().positive().optional().default(10),
});

export const GroupedSelectedNovelsResponseSchema = z.record(
  CategorySelectedNovelSchema,
  z.array(SelectedNovelResponseSchema)
);

export type CategorySelectedNovel = z.infer<typeof CategorySelectedNovelSchema>;
// export type SelectedNovelResponse = z.infer<typeof SelectedNovelResponseSchema>;
export type SelectedNovelResponse = {
  id: number;
  source_novel_id: number;
  category_selected: CategorySelectedNovel;
  country_code: string;
  created_at: string;
  updated_at: string;
  novels: NovelDetailResponse;
};
export type AddSelectedNovelRequest = z.infer<
  typeof AddSelectedNovelRequestSchema
>;
export type BulkAddSelectedNovelRequest = z.infer<
  typeof BulkAddSelectedNovelRequestSchema
>;
export type UpdateSelectedNovelRequest = z.infer<
  typeof UpdateSelectedNovelRequestSchema
>;
export type GetSelectedNovelsRequest = z.infer<
  typeof GetSelectedNovelsRequestSchema
>;
export type GroupedSelectedNovelsResponse = {
  [key in CategorySelectedNovel]: SelectedNovelResponse[];
};
