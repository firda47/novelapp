import { z } from "zod";

// Zod Schemas untuk Update Request
export const UpdateLeaderboardRequestSchema = z.object({
  leaderboards: z
    .array(
      z.object({
        source_novel_id: z
          .number()
          .int()
          .gt(0, { message: "Novel ID must be > 0" }),
        source_user_id: z
          .number()
          .int()
          .gt(0, { message: "User ID must be > 0" }),
        rank: z
          .number()
          .int()
          .gte(1)
          .lte(10, { message: "Rank must be between 1 and 10" }),
      })
    )
    .length(10, { message: "Leaderboard must contain exactly 10 novels" })
    .refine(
      (data) => {
        const novelIds = data.map((item) => item.source_novel_id);
        const ranks = data.map((item) => item.rank);
        return (
          new Set(novelIds).size === novelIds.length &&
          new Set(ranks).size === ranks.length
        );
      },
      { message: "Duplicate novel IDs or ranks are not allowed" }
    ),
  notified: z.boolean().default(false),
});
