import { CookiesInstance } from "@/src/types";
import {
  APIResponse,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import { Session } from "next-auth";
import { revalidateTag } from "next/cache";
import { newLeaderboardShortNovelsModules } from "../../config/supabase/modules/leaderboard-short-novels-modules";
import { newNotificationModules } from "../../config/supabase/modules/notifications_modules";
import { newUserModules } from "../../config/supabase/modules/users-module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  LeaderboardShortNovelResponse,
  UpdateLeaderboardRequest,
} from "../../dtos/leaderboard-short-novels-dto";
import { UpdateLeaderboardRequestSchema } from "../../validations/leaderboard-short-novels-validation";

export const getLeaderboardShortNovels = async (
  ck: CookiesInstance
): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newLeaderboardShortNovelsModules();

    const { data, error } = await mod.getLeaderboard(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch leaderboard");
    }

    return {
      message: "Leaderboard fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateLeaderboardShortNovels = async (
  ck: CookiesInstance,
  data: UpdateLeaderboardRequest,
  session: Session
): Promise<APIResponse<LeaderboardShortNovelResponse[] | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData = UpdateLeaderboardRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newLeaderboardShortNovelsModules();
    const userMod = newUserModules();
    const notifMod = newNotificationModules();
    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin can update leaderboard"
      );
    }
    let notificationMessages: {
      message: string;
      novel_id: number;
      source_creator_id: number;
    }[] = [];
    // Validasi novel
    for (const item of validatedData.leaderboards) {
      const { data: novel, error: novelError } = await mod.findNovelById(
        item.source_novel_id,
        supabase
      );
      console.log("🚀 ~ novelError:", novelError);
      if (novelError || !novel) {
        return mapSupabaseError(
          novelError,
          `Novel ID ${item.source_novel_id} not found`
        );
      }
      if (!novel.is_short) {
        return {
          message: `Novel ID ${item.source_novel_id} is not a short novel`,
          payload: {
            data: null,
            errors: [
              { message: "Not a short novel", field: "source_novel_id" },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }
      if (novel.source_creator_id !== item.source_user_id) {
        return {
          message: `User ID ${item.source_user_id} does not own novel ID ${item.source_novel_id}`,
          payload: {
            data: null,
            errors: [{ message: "Invalid ownership", field: "source_user_id" }],
          },
          status: "error",
          status_code: 400,
        };
      }

      if (validatedData.notified) {
        notificationMessages.push({
          message: `Hi, Your novels "${novel.title}" has been updated to rank ${item.rank}, let's cheak it!`,
          novel_id: item.source_novel_id,
          source_creator_id: item.source_user_id,
        });
      }
    }

    // Upsert leaderboard
    const entries = validatedData.leaderboards.map((item) => ({
      source_novel_id: item.source_novel_id,
      source_user_id: item.source_user_id,
      rank: item.rank,
      updated_by_id: session.user.user_id!,
    }));

    const { data: updatedLeaderboard, error: upsertError } =
      await mod.upsertLeaderboard(entries, supabase);
    console.log("🚀 ~ upsertError:", upsertError);
    if (upsertError || !updatedLeaderboard) {
      console.log("🚀 ~ upsertError:", upsertError);
      return mapSupabaseError(upsertError, "Failed to update leaderboard");
    }

    if (validatedData.notified && notificationMessages.length > 0) {
      {
        for (const m of notificationMessages) {
          const { data: notifications, error: notificationError } =
            await notifMod.createNotification(
              {
                message: m.message,
                title: "Leaderboard Update",
                source_user_id: m.source_creator_id,
                redirect_url: "",
                type: "novel_updated",
              },
              supabase
            );
          if (notificationError || !notifications) {
            return mapSupabaseError(
              notificationError,
              "Failed to create notifications"
            );
          }
        }
      }
    }
    revalidateTag("leaderboard_short_novels");
    return {
      message: "Leaderboard updated successfully",
      payload: {
        data: updatedLeaderboard,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Unexpected error");
  }
};
