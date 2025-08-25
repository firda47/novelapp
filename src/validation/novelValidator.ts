import { z } from "zod";

class NovelValidator {
  static readonly UPLOAD_NOVEL = z.object({
    novelId: z.string().min(1, "Novel ID is required"),
    audio_synopsis: z.string().url().or(z.literal("")).optional().default(""),

    blur_hash_cover: z.string().optional().default(""),
    gender_target: z.enum(["Female", "Male"]).default("Female"),
    rate_age: z.number().int().min(0).max(100).default(15),
    selectedGenres: z
      .array(z.string())
      .min(1, "Please select at least one genre"),
    chapter_coins: z.record(z.number().int().min(0)), // Sesuaikan nama field
  });
}

export default NovelValidator;
