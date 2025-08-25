import { APIResponse, mapSupabaseError } from "@/src/types/api";
import { Session } from "next-auth";
import { cookies } from "next/headers";
import { newNovelModules } from "../../config/supabase/modules/novels_module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  UnpublishNovelResponse,
  UnpublishReviewDetail,
} from "../../dtos/novel-dto";
import { ChapterUnpublishRequestSchema } from "../../validations/novel-validation";
import { validateOwnership } from "./novel-supabase-service";

export const unpublishChapters = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  novelId: number,
  data: { reason: string; unpublish_chapters: number[] }
): Promise<APIResponse<UnpublishNovelResponse | null>> => {
  try {
    const validatedData = ChapterUnpublishRequestSchema.parse(data);
    // console.log("🚀 ~ validatedData:", validatedData);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    const isAdmin = session.user.role === "admin";
    if (!userId) {
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };
    }

    // Validasi novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novelId,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validasi chapters
    const { data: chapters, error: chapterError } = await mod.findChaptersByIds(
      novelId,
      validatedData.unpublish_chapters,
      supabase
    );
    if (chapterError || !chapters) {
      return mapSupabaseError(chapterError, "One or more chapters not found");
    }

    if (!isAdmin) {
      const ownershipError = await validateOwnership(
        novel,
        session,
        mod,
        supabase
      );
      if (ownershipError) return ownershipError;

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

    const request: UnpublishNovelResponse = {
      source_novel_id: novelId,
      requested_by_id: userId,
      reason: `${validatedData.reason} (Chapters: ${validatedData.unpublish_chapters.join(", ")})`,
      status: isAdmin ? "processed_unpublished" : "pending_unpublished",
      requested_at: new Date().toISOString(),
      unpublish_expires_at: isAdmin
        ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        : undefined,
    };

    const { data: createdRequest, error: createError } =
      await mod.createUnpublishRequest(request, supabase);
    if (createError || !createdRequest || !createdRequest.request_id) {
      console.error("Create unpublish request error:", createError);
      return mapSupabaseError(
        createError,
        "Failed to create unpublish request"
      );
    }

    if (isAdmin) {
      const review: UnpublishReviewDetail = {
        source_request_id: createdRequest.request_id!,
        source_novel_id: novelId,
        reviewed_by_id: userId,
        status: "approved_unpublished",
        created_at: new Date().toISOString(),
        comment: validatedData.reason || "Admin unpublished chapters",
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

      const { error: updateChaptersError } = await mod.updateChapters(
        validatedData.unpublish_chapters,
        { is_published: false, updated_at: new Date().toISOString() },
        supabase
      );
      if (updateChaptersError) {
        return mapSupabaseError(
          updateChaptersError,
          "Failed to unpublish chapters"
        );
      }

      //  !Remove Head true head: true
      // const { count, error: countError } = await (await supabase)
      //   .from("chapters")
      //   .select("chapter_id", { count: "exact" })
      //   .eq("source_novel_id", novelId)
      //   .eq("is_published", true); // Ubah ke true untuk menghitung published chapters

      // if (countError) {
      //   console.error("Count published chapters error:", countError);
      //   return mapSupabaseError(
      //     countError,
      //     "Failed to count total chapters after unpublish"
      //   );
      // }

      const { data: updatedChapters, error: chaptersCountError } = await (
        await supabase
      )
        .from("chapters")
        .select("word_count")
        .eq("source_novel_id", novel.novel_id)
        .eq("is_published", true);
      if (chaptersCountError) {
        throw new Error(
          `Gagal mengambil chapter untuk menghitung total: ${chaptersCountError.message}`
        );
      }
      const totalChapters = updatedChapters.length;
      const totalWords = updatedChapters.reduce(
        (sum, ch) => sum + (ch.word_count || 0),
        0
      );
      const { error: updateNovelError } = await mod.updateNovel(
        novelId,
        { total_chapters: totalChapters, total_words: totalWords },
        supabase
      );
      if (updateNovelError) {
        return mapSupabaseError(
          updateNovelError,
          "Failed to update novel total chapters"
        );
      }
      return {
        message: "Chapters unpublished successfully by admin",
        payload: { data: createdRequest, errors: [] },
        status: "success",
        status_code: 200,
      };
    }

    if (!hasTransactions) {
      const review: UnpublishReviewDetail = {
        source_request_id: createdRequest.request_id!,
        source_novel_id: novelId,
        reviewed_by_id: userId,
        status: "approved_unpublished",
        created_at: new Date().toISOString(),
        comment: "Your request has automatically been approved.",
      };

      const { error: reviewError } = await mod.createUnpublishReview(
        review,
        supabase
      );
      if (reviewError) {
        console.error("Create unpublish review error:", reviewError);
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

      const { error: updateRequestError } = await mod.updateUnpublishRequest(
        createdRequest.request_id!,
        updates,
        supabase
      );
      if (updateRequestError) {
        console.error("Update unpublish request error:", updateRequestError);
        return mapSupabaseError(
          updateRequestError,
          "Failed to update unpublish request"
        );
      }

      const { error: updateChaptersError } = await mod.updateChapters(
        validatedData.unpublish_chapters,
        { is_published: false, updated_at: new Date().toISOString() },
        supabase
      );
      if (updateChaptersError) {
        console.error("Update chapters error:", updateChaptersError);
        return mapSupabaseError(
          updateChaptersError,
          "Failed to unpublish chapters"
        );
      }
      const { data: updatedChapters, error: chaptersCountError } = await (
        await supabase
      )
        .from("chapters")
        .select("word_count")
        .eq("source_novel_id", novel.novel_id)
        .eq("is_published", true);
      if (chaptersCountError) {
        throw new Error(
          `Gagal mengambil chapter untuk menghitung total: ${chaptersCountError.message}`
        );
      }
      const totalChapters = updatedChapters.length;
      const totalWords = updatedChapters.reduce(
        (sum, ch) => sum + (ch.word_count || 0),
        0
      );
      const { error: updateNovelError } = await mod.updateNovel(
        novelId,
        { total_chapters: totalChapters, total_words: totalWords },
        supabase
      );
      if (updateNovelError) {
        return mapSupabaseError(
          updateNovelError,
          "Failed to update novel total chapters"
        );
      }
      // console.log(
      //   `Notify purchased users: Chapters unpublished: ${validatedData.reason}`
      // );
      return {
        message: "Chapters unpublished successfully",
        payload: {
          data: { ...createdRequest, status: updates.status },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    return {
      message:
        "Unpublish request for chapters created successfully, awaiting admin approval",
      payload: { data: createdRequest, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    console.error("Unpublish chapters error:", err);
    return mapSupabaseError(
      err,
      "Failed to create unpublish request for chapters"
    );
  }
};

export const republishChapters = async (
  ck: ReturnType<typeof cookies>,
  session: Session,
  novelId: number,
  data: { reason: string; unpublish_chapters: number[] }
): Promise<APIResponse<UnpublishNovelResponse | null>> => {
  // console.log("--- Memulai proses republishChapters ---");
  try {
    const validatedData = ChapterUnpublishRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    const isAdmin = session.user.role === "admin";

    if (!userId) {
      // console.error("Kesalahan: Sesi tidak ditemukan.");
      return {
        message: "Missing session",
        payload: { data: null, errors: [] },
        status: "error",
        status_code: 401,
      };
    }

    // console.log(
    //   `Pengguna ${userId} mencoba republish chapter untuk novelId: ${novelId}`
    // );
    // console.log(
    //   `Chapters yang akan direpublish: ${validatedData.unpublish_chapters.join(", ")}`
    // );

    // Validasi novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novelId,
      supabase
    );
    if (novelError || !novel) {
      // console.error(
      //   `Kesalahan validasi novel: ${novelError?.message || "Novel tidak ditemukan"}`
      // );
      return mapSupabaseError(novelError, "Novel not found");
    }
    // console.log(`Novel ditemukan: '${novel.title}'`);

    // Validasi chapters
    const { data: chapters, error: chapterError } = await mod.findChaptersByIds(
      novelId,
      validatedData.unpublish_chapters,
      supabase
    );
    if (chapterError || !chapters) {
      // console.error(
      //   `Kesalahan validasi chapters: ${chapterError?.message || "Satu atau lebih chapter tidak ditemukan"}`
      // );
      return mapSupabaseError(chapterError, "One or more chapters not found");
    }
    // console.log(`Chapters yang akan direpublish berhasil divalidasi.`);

    // Validasi kepemilikan jika bukan admin
    if (!isAdmin) {
      const ownershipError = await validateOwnership(
        novel,
        session,
        mod,
        supabase
      );
      if (ownershipError) {
        // console.error("Kesalahan validasi kepemilikan.");
        return ownershipError;
      }
    }
    // console.log("Validasi kepemilikan berhasil.");

    // Cek review terbaru
    const { data: review, error: reviewError } =
      await mod.getLatestApprovedReviewByNovelID(novelId, supabase);
    if (
      !isAdmin &&
      (reviewError || !review || review.status !== "approved_unpublished")
    ) {
      // console.error(
      //   `Kesalahan: Tidak ada permintaan unpublish yang aktif untuk non-admin.`
      // );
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
    // console.log("Validasi review berhasil.");

    // Cek apakah chapter terjadwal di chapter_publish_schedules
    const { data: chapterSchedules, error: scheduleError } = await (
      await supabase
    )
      .from("chapter_publish_schedules")
      .select("schedule_id, source_chapter_id, source_schedule_summary_id")
      .in("source_chapter_id", validatedData.unpublish_chapters)
      .eq("status", "pending");

    if (scheduleError) {
      // console.error(`Gagal memeriksa jadwal chapter: ${scheduleError.message}`);
      return mapSupabaseError(scheduleError, "Gagal memeriksa jadwal chapter");
    }
    // console.log(
    //   `Ditemukan ${chapterSchedules?.length || 0} jadwal chapter yang pending.`
    // );

    // --- Langkah Kunci: Perbarui status `is_published` pada tabel `chapters` ---
    // console.log("Mulai memperbarui status is_published menjadi TRUE.");
    const { error: updateChaptersError } = await mod.updateChapters(
      validatedData.unpublish_chapters,
      { is_published: true, updated_at: new Date().toISOString() },
      supabase
    );
    if (updateChaptersError) {
      // console.error(
      //   `Gagal memperbarui chapter (is_published): ${updateChaptersError.message}`
      // );
      return mapSupabaseError(
        updateChaptersError,
        "Failed to republish Chapters"
      );
    }
    // console.log("Pembaruan status is_published pada chapters berhasil.");

    // Perbarui chapter_publish_schedules
    if (chapterSchedules && chapterSchedules.length > 0) {
      const scheduleIds = chapterSchedules.map((s) => s.schedule_id);
      // console.log(
      //   `Mulai memperbarui status chapter_publish_schedules untuk IDs: ${scheduleIds.join(", ")}`
      // );
      const { error: updateScheduleError } = await (
        await supabase
      )
        .from("chapter_publish_schedules")
        .update({
          status: "published",
          updated_at: new Date().toISOString(),
        })
        .in("schedule_id", scheduleIds)
        .eq("status", "pending");

      if (updateScheduleError) {
        // console.error(
        //   `Gagal memperbarui chapter_publish_schedules: ${updateScheduleError.message}`
        // );
        return mapSupabaseError(
          updateScheduleError,
          "Failed to update chapter_publish_schedules"
        );
      }
      // console.log("Pembaruan chapter_publish_schedules berhasil.");

      // Catat source_schedule_summary_id yang terpengaruh
      const updatedScheduleSummaries: Set<number> = new Set(
        chapterSchedules
          .map((s) => s.source_schedule_summary_id)
          .filter((id) => id !== null)
      );

      // Perbarui publish_schedule_summaries
      // console.log(
      //   `Mulai memperbarui publish_schedule_summaries untuk IDs: ${Array.from(updatedScheduleSummaries).join(", ")}`
      // );
      for (const summaryId of updatedScheduleSummaries) {
        const { data: pendingSchedules, error: pendingError } = await (
          await supabase
        )
          .from("chapter_publish_schedules")
          .select("schedule_id")
          .eq("source_schedule_summary_id", summaryId)
          .eq("status", "pending");

        if (pendingError) {
          // console.error(
          //   `Gagal menghitung jadwal pending untuk summaryId ${summaryId}: ${pendingError.message}`
          // );
          return mapSupabaseError(
            pendingError,
            "Failed to count pending schedules"
          );
        }

        const remainingChapters = pendingSchedules.length;
        const newStatus = remainingChapters === 0 ? "completed" : "active";

        // console.log(
        //   `Summary ${summaryId}: sisa chapter pending = ${remainingChapters}, status baru = '${newStatus}'`
        // );
        const { error: summaryUpdateError } = await (
          await supabase
        )
          .from("publish_schedule_summaries")
          .update({
            remaining_chapters: remainingChapters,
            status: newStatus,
            updated_at: new Date().toISOString(),
          })
          .eq("schedule_summary_id", summaryId);

        if (summaryUpdateError) {
          // console.error(
          //   `Gagal memperbarui publish_schedule_summaries untuk summaryId ${summaryId}: ${summaryUpdateError.message}`
          // );
          return mapSupabaseError(
            summaryUpdateError,
            "Fail to update publish_schedule_summaries"
          );
        }
      }
      // console.log("Pembaruan publish_schedule_summaries berhasil.");
    } else {
      // console.log("Tidak ada chapter yang terjadwal, melanjutkan...");
    }

    // --- Langkah Kunci: Hitung ulang `total_chapters` setelah pembaruan ---
    // console.log("Mulai menghitung ulang total chapter yang sudah dipublikasi.");
    // const { count: totalChaptersCount, error: countError } = await (
    //   await supabase
    // )
    //   .from("chapters")
    //   .select("chapter_id", { count: "exact" })
    //   .eq("source_novel_id", novelId)
    //   .eq("is_published", true);

    // if (countError) {
    //   // console.error(`Gagal menghitung total chapter: ${countError.message}`);
    //   return mapSupabaseError(
    //     countError,
    //     "Gagal menghitung total chapter setelah republish"
    //   );
    // }
    // const totalChapters = totalChaptersCount ?? 0;

    const { data: updatedChapters, error: chaptersCountError } = await (
      await supabase
    )
      .from("chapters")
      .select("word_count")
      .eq("source_novel_id", novel.novel_id)
      .eq("is_published", true);
    if (chaptersCountError) {
      throw new Error(
        `Gagal mengambil chapter untuk menghitung total: ${chaptersCountError.message}`
      );
    }
    const totalChapters = updatedChapters.length;
    const totalWords = updatedChapters.reduce(
      (sum, ch) => sum + (ch.word_count || 0),
      0
    );
    // console.log(`Total chapter yang dipublikasi sekarang: ${totalChapters}`);

    // Perbarui tabel novel
    // console.log("Mulai memperbarui total_chapters pada tabel novel.");
    const { error: updateNovelError } = await mod.updateNovel(
      novelId,
      { total_chapters: totalChapters, total_words: totalWords },
      supabase
    );
    if (updateNovelError) {
      // console.error(
      //   `Gagal memperbarui novel total chapters: ${updateNovelError.message}`
      // );
      return mapSupabaseError(
        updateNovelError,
        "Failed to update novel total chapters"
      );
    }
    // console.log("Pembaruan novel total chapters berhasil.");

    // ... (Logika pembuatan request log dan notifikasi lainnya) ...
    // Buat request republish untuk log
    const newRequest: UnpublishNovelResponse = {
      source_novel_id: novelId,
      source_parent_request_id: review?.source_request_id,
      requested_by_id: userId,
      reason: `${validatedData.reason} (Chapters: ${validatedData.unpublish_chapters.join(", ")})`,
      status: "republished_unpublished",
      requested_at: new Date().toISOString(),
    };

    const { data: createdRequest, error: createError } =
      await mod.createUnpublishRequest(newRequest, supabase);
    if (createError || !createdRequest) {
      // console.error(
      //   `Gagal membuat permintaan unpublish: ${createError?.message}`
      // );
      return mapSupabaseError(createError, "Faile Create Unpublish Request");
    }

    // Kirim notifikasi
    // console.log("Mulai mengirim notifikasi.");
    const notification = {
      source_user_id: novel.source_creator_id,
      type: "chapter_republished",
      title: `Chapter of '${novel.title}' already republished`,
      message: `Chapter ${validatedData.unpublish_chapters.join(", ")} telah direpublish. Alasan: ${validatedData.reason}`,
      redirect_url: `/https:fiksiplus.com/novels/${novelId}`,
    };
    const { error: creatorNotifError } = await mod.createNotification(
      notification,
      supabase
    );
    if (creatorNotifError) {
      // console.error(
      //   `Gagal membuat notifikasi untuk creator: ${creatorNotifError.message}`
      // );
      return mapSupabaseError(
        creatorNotifError,
        "Gagal membuat notifikasi untuk creator"
      );
    }

    if (novel.is_collaborative && novel.source_team_id) {
      const { data: members, error: membersError } =
        await mod.findTeamMembersByTeamID(novel.source_team_id, supabase);
      if (membersError) {
        // console.error(`Gagal mengambil anggota tim: ${membersError.message}`);
        return mapSupabaseError(membersError, "Gagal mengambil anggota tim");
      }
      for (const member of members || []) {
        if (member.source_user_id !== novel.source_creator_id) {
          const teamNotif = {
            ...notification,
            source_user_id: member.source_user_id,
          };
          const { error: teamNotifError } = await mod.createNotification(
            teamNotif,
            supabase
          );
          if (teamNotifError) {
            // console.error(
            //   `Gagal membuat notifikasi tim untuk user ${member.source_user_id}: ${teamNotifError.message}`
            // );
            return mapSupabaseError(
              teamNotifError,
              "Gagal membuat notifikasi tim"
            );
          }
        }
      }
    }
    // console.log("Proses notifikasi selesai.");

    // console.log("--- Proses republishChapters berhasil ---");
    return {
      message: "Republished chapter successfully",
      payload: { data: createdRequest, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.error("--- Kesalahan fatal saat merepublish chapter ---");
    // console.error("Stack trace:", err.stack);
    return mapSupabaseError(err, "Gagal merepublish chapter");
  }
};
