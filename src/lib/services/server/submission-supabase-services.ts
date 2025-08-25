import {
  APIResponse,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import {
  validateContentType,
  convertEditorJSToPlainText,
  normalizeTextPreserveLeadingSpaces,
} from "@/src/utils/editor-js";
import { Session } from "next-auth";
import { cookies } from "next/headers";
import { newNovelModules } from "../../config/supabase/modules/novels_module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import {
  ChapterDraftResponse,
  DraftHistoryResponse,
  NovelDraftResponse,
  ReSubmitNovelRequest,
  ReSubmitNovelResponse,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
  SubmitNovelRequest,
  SubmitNovelResponse,
} from "../../dtos/novel-dto";
import {
  ReSubmitNovelRequestSchema,
  ReviewSubmissionRequestSchema,
  SubmitNovelRequestSchema,
} from "../../validations/novel-validation";
import { CookiesInstance, SupabaseServerInstance } from "@/src/types";
import { validateOwnership } from "./novel-supabase-service";
import { SubmissionStatus } from "@/src/types/novel";
import { NovelModules } from "../../interface/novel-interface";

export const reviewSubmissionNewFeatures = async (
  ck: ReturnType<typeof cookies>,
  submission_id: number,
  data: ReviewSubmissionRequest,
  session: Session
): Promise<APIResponse<ReviewSubmissionResponse | null>> => {
  try {
    const validatedData = ReviewSubmissionRequestSchema.parse(data);
    console.log(
      "🚀 ~ reviewSubmissionNewFeatures ~ validatedData:",
      validatedData
    );
    console.log("🚀  ~ chapter_coins:", validatedData.chapter_coins);

    // return {
    //   message: "User not found",
    //   payload: {
    //     data: null,
    //     errors: [{ message: "User not found", field: "user_id" }],
    //   },
    //   status: "error",
    //   status_code: 404,
    // };
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();
    const userId = session.user.user_id;

    if (!userId) {
      return {
        message: "User not found",
        payload: {
          data: null,
          errors: [{ message: "User not found", field: "user_id" }],
        },
        status: "error",
        status_code: 404,
      };
    }

    // Validate admin
    const { data: user, error: userError } = await mod.findUserByID(
      userId,
      supabase
    );
    if (userError || !user || user.role !== "admin") {
      return {
        message: "Only admins can review submissions",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "role" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    const { data: submission, error: submissionError } =
      await mod.findSubmissionById(submission_id, supabase);
    if (submissionError || !submission) {
      return mapSupabaseError(submissionError, "Submission not found");
    }

    const { data: novel, error: novelError } = await mod.findNovelByID(
      submission.source_novel_id,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    if (!["in_review"].includes(submission.submission_status)) {
      return {
        message: `Submission is not in submitted or in_review status, current: ${submission.submission_status}`,
        payload: {
          data: null,
          errors: [
            {
              message: "Invalid submission status",
              field: "submission_status",
            },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    // Cek apakah novel sudah dipublikasikan atau memiliki riwayat persetujuan
    const { data: isNeverApproved, error: rpcError } = await (
      await supabase
    ).rpc("is_novel_never_approved", { novel_id: novel.novel_id });
    if (rpcError) {
      return mapSupabaseError(
        rpcError,
        "Failed to check novel approval status"
      );
    }
    // ! Removed Condition isPublished to app to only used is Never Approved
    // const isPublished = novel.is_published_to_app || !isNeverApproved;
    const isPublished = !isNeverApproved;
    // console.log(
    //   "🚀 ~ reviewSubmissionNewFeatures ~ isNeverApproved:",
    //   isNeverApproved
    // );
    // console.log(
    //   "🚀 ~ reviewSubmissionNewFeatures ~ novel.is_published_to_app:",
    //   novel.is_published_to_app
    // );

    // Ambil chapter metadata dengan draft
    const { data: chapterMetadata, error: metadataError } = await (
      await supabase
    ).rpc("get_chapter_metadatas_with_drafts_by_order", {
      novel_id: novel.novel_id,
      chapter_order: submission.chapter_order,
    });
    if (metadataError || !chapterMetadata) {
      return mapSupabaseError(
        metadataError,
        "Failed to fetch chapter metadata"
      );
    }

    // Ambil novel draft jika sudah dipublikasikan
    let novelDraft: NovelDraftResponse | null = null;
    if (isPublished) {
      const { data, error } = await (await supabase)
        .from("novel_drafts")
        .select("*")
        .eq("source_novel_id", novel.novel_id)
        .eq("is_active", true)
        .eq("status", "pending")
        .single();
      if (error && error.code !== "PGRST116") {
        return mapSupabaseError(error, "Failed to fetch novel draft");
      }
      novelDraft = data;
    }

    // Ambil chapter drafts jika sudah dipublikasikan
    let chapterDrafts: ChapterDraftResponse[] = [];
    if (isPublished) {
      const { data, error } = await (await supabase)
        .from("chapter_drafts")
        .select("*")
        .eq("source_novel_id", novel.novel_id)
        .eq("is_active", true)
        .eq("status", "pending");
      if (error && error.code !== "PGRST116") {
        return mapSupabaseError(error, "Failed to fetch chapter drafts");
      }
      chapterDrafts = data || [];
    }

    // Validasi chapter coins dan schedule jika disetujui
    if (validatedData.status === "approved") {
      // console.log("🚀 ~ chapterMetadata:", chapterMetadata);
      // console.log(
      //   "🚀 ~ validatedData.chapter_coins:",
      //   validatedData.chapter_coins
      // );
      // console.log("🚀 ~ chapterDrafts:", chapterDrafts);

      if (!validatedData.chapter_coins) {
        const message = `Please to Provide chapter coin when theres novel approved, this actually used to indicate that the chapter has been approved`;

        // console.log("🚀 ~ message:", message);
        return {
          message,
          payload: {
            data: null,
            errors: [
              { message: "Invalid chapter count", field: "chapter_coins" },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }

      const chapterIds = new Set(
        chapterMetadata.map((ch: any) => ch.chapter_id)
      );
      // Merge Chapter
      for (const coin of validatedData.chapter_coins) {
        if (!chapterIds.has(coin.chapter_id)) {
          // console.log(`Invalid chapter ID: ${coin.chapter_id}`);
          return {
            message: `Invalid chapter ID: ${coin.chapter_id}`,
            payload: {
              data: null,
              errors: [
                {
                  message: `Invalid chapter ID: ${coin.chapter_id}`,
                  field: "chapter_id",
                },
              ],
            },
            status: "error",
            status_code: 400,
          };
        }
      }

      // Validasi publish schedule
      if (validatedData.publish_schedule) {
        const scheduleChapterIds = new Set(
          validatedData.publish_schedule.chapter_ids || []
        );
        for (const chapterId of scheduleChapterIds) {
          if (!chapterIds.has(chapterId)) {
            return {
              message: `Invalid chapter ID in publish_schedule: ${chapterId}`,
              payload: {
                data: null,
                errors: [
                  {
                    message: `Invalid chapter ID: ${chapterId}`,
                    field: "publish_schedule.chapter_ids",
                  },
                ],
              },
              status: "error",
              status_code: 400,
            };
          }
        }

        // Validasi custom_schadules untuk interval: custom
        if (validatedData.publish_schedule.interval === "custom") {
          if (
            !validatedData.publish_schedule.custom_schadules ||
            validatedData.publish_schedule.custom_schadules.length === 0
          ) {
            return {
              message: "custom_schadules is required for custom interval",
              payload: {
                data: null,
                errors: [
                  {
                    message: "Missing custom_schadules",
                    field: "publish_schedule.custom_schadules",
                  },
                ],
              },
              status: "error",
              status_code: 400,
            };
          }

          const customScheduleChapterIds = new Set(
            validatedData.publish_schedule.custom_schadules.map(
              (s) => s.chapter_id
            )
          );
          for (const schedule of validatedData.publish_schedule
            .custom_schadules) {
            if (!schedule.chapter_id || !schedule.custom_date) {
              return {
                message:
                  "Each custom_schadule must have chapter_id and custom_date",
                payload: {
                  data: null,
                  errors: [
                    {
                      message: "Invalid custom_schadule",
                      field: "publish_schedule.custom_schadules",
                    },
                  ],
                },
                status: "error",
                status_code: 400,
              };
            }
            if (!scheduleChapterIds.has(schedule.chapter_id)) {
              return {
                message: `Invalid chapter_id in custom_schadules: ${schedule.chapter_id}`,
                payload: {
                  data: null,
                  errors: [
                    {
                      message: `Invalid chapter_id: ${schedule.chapter_id}`,
                      field: "publish_schedule.custom_schadules",
                    },
                  ],
                },
                status: "error",
                status_code: 400,
              };
            }
          }
          // Pastikan semua chapter_ids dalam publish_schedule ada di custom_schadules
          for (const chapterId of scheduleChapterIds) {
            if (!customScheduleChapterIds.has(chapterId)) {
              return {
                message: `Chapter ${chapterId} in chapter_ids missing in custom_schadules`,
                payload: {
                  data: null,
                  errors: [
                    {
                      message: `Missing custom_schadule for chapter ${chapterId}`,
                      field: "publish_schedule.custom_schadules",
                    },
                  ],
                },
                status: "error",
                status_code: 400,
              };
            }
          }
        } else if (
          validatedData.publish_schedule.custom_schadules &&
          validatedData.publish_schedule.custom_schadules.length > 0
        ) {
          return {
            message:
              "custom_schadules should only be provided for custom interval",
            payload: {
              data: null,
              errors: [
                {
                  message: "Invalid custom_schadules",
                  field: "publish_schedule.custom_schadules",
                },
              ],
            },
            status: "error",
            status_code: 400,
          };
        }
      }
    }

    try {
      // Buat review
      const review = {
        source_submission_id: submission_id,
        source_reviewer_id: userId,
        status: validatedData.status,
        notes: validatedData.notes || null,
      };
      const { data: reviewData, error: reviewError } = await mod.createReview(
        review,
        supabase
      );
      if (reviewError || !reviewData) {
        throw new Error(`Failed to create review: ${reviewError?.message}`);
      }

      // Update status submission
      const newSubmissionStatus =
        validatedData.status === "approved" ? "approved" : "rejected";
      const { error: submissionUpdateError } = await mod.updateSubmissionStatus(
        submission_id,
        newSubmissionStatus,
        supabase
      );
      if (submissionUpdateError) {
        throw new Error(
          `Failed to update submission: ${submissionUpdateError.message}`
        );
      }

      let scheduledChapterIds: number[] = [];
      let scheduleSummaryId: number | null = null;
      let endSchedulePubDate: Date | null = null;

      // Update novel dan chapters jika disetujui
      if (validatedData.status === "approved") {
        const novelUpdates: Record<string, any> = {
          submission_status: newSubmissionStatus,
          last_updated: new Date().toISOString(),
        };

        if (isPublished && novelDraft) {
          // Merge novel draft
          novelUpdates.title = novelDraft.title || novel.title;
          novelUpdates.description =
            novelDraft.description || novel.description;
          // novelUpdates.cover = novelDraft.genre || novel.genre;
          novelUpdates.audio_synopsis =
            novelDraft.audio_synopsis || novel.audio_synopsis;
          novelUpdates.pen_name = novelDraft.pen_name || novel.pen_name;
          novelUpdates.rate_age = novelDraft.rate_age ?? novel.rate_age;
          novelUpdates.gender_target =
            novelDraft.gender_target || novel.gender_target;
          novelUpdates.source_main_genre_id =
            novelDraft.source_main_genre_id || novel.source_main_genre_id;
          if (novelDraft.cover) {
            novelUpdates.cover = novelDraft.cover;
          }
        } else if (!isPublished) {
          novelUpdates.is_published_to_app = true;
          novelUpdates.publication_date = new Date().toISOString();
        }

        if (validatedData.audio_synopsis) {
          novelUpdates.audio_synopsis = validatedData.audio_synopsis;
        }
        novelUpdates.updated_at = new Date().toISOString();

        const { error: novelUpdateError } = await mod.updateNovel(
          novel.novel_id,
          novelUpdates,
          supabase
        );
        if (novelUpdateError) {
          throw new Error(
            `Failed to update novel: ${novelUpdateError.message}`
          );
        }

        // Update genres jika ada draft novel
        if (isPublished && novelDraft && novelDraft.genres) {
          const { data: existingGenres, error: genresError } = await (
            await supabase
          )
            .from("novel_genres")
            .select("source_genre_id")
            .eq("source_novel_id", novel.novel_id);
          if (genresError) {
            throw new Error(
              `Failed to fetch existing genres: ${genresError.message}`
            );
          }

          const existingGenreIds = existingGenres.map((g) => g.source_genre_id);
          const newGenreIds = novelDraft.genres;
          const genresToDelete = existingGenreIds.filter(
            (id) => !newGenreIds.includes(id)
          );
          const genresToAdd = newGenreIds
            .filter((id: string) => !existingGenreIds.includes(id))
            .map((genre_id: string) => ({
              source_novel_id: novel.novel_id,
              source_genre_id: genre_id,
            }));

          if (genresToDelete.length > 0) {
            const { error: deleteError } = await (await supabase)
              .from("novel_genres")
              .delete()
              .eq("source_novel_id", novel.novel_id)
              .in("source_genre_id", genresToDelete);
            if (deleteError) {
              throw new Error(
                `Failed to delete genres: ${deleteError.message}`
              );
            }
          }

          if (genresToAdd.length > 0) {
            const { error: insertError } = await (await supabase)
              .from("novel_genres")
              .insert(genresToAdd);
            if (insertError) {
              throw new Error(
                `Failed to insert new genres: ${insertError.message}`
              );
            }
          }
        }

        let totalCoins = 0;
        // let chapterNumber = 1;
        const chapterIdMap: Map<number, number> = new Map();
        const updatedScheduleSummaries: Set<number> = new Set();

        // TODO: New Feat
        // Identifikasi chapter yang harus dihapus (tidak ada di validatedData.chapter_coins)
        const validChapterIds = new Set(
          validatedData.chapter_coins?.map((c) => c.chapter_id)
        );
        const chaptersToDelete = chapterMetadata
          .filter((meta: any) => !validChapterIds.has(meta.chapter_id))
          .map((meta: any) => meta.chapter_id);

        //!Bug (ONLY UPDATED IF CHAPTER DRAFT HAS LENGTH MORE THAN 0, BUT NOT CONDITION THE NOVEL HAS NOT UPDATED IN CHAPTER DRAFT BUT COIN REQUEST TO BE UPDATED )
        if (isPublished) {
          // if (isPublished && orderedChapterItems.length > 0) {
          for (const draft of chapterDrafts) {
            // Check if chapter is part of an active schedule
            let existingChapterSchedule = null;
            if (draft.source_chapter_id) {
              const { data: existingChapter, error: chapterScheduleError } =
                await (await supabase)
                  .from("chapter_publish_schedules")
                  .select("schedule_id, source_schedule_summary_id")
                  .eq("source_chapter_id", draft.source_chapter_id)
                  .eq("status", "pending")
                  .single();
              if (
                chapterScheduleError &&
                chapterScheduleError.code !== "PGRST116"
              ) {
                throw new Error(
                  `Failed to check existing chapter schedule: ${chapterScheduleError.message}`
                );
              }

              existingChapterSchedule = existingChapter;
            }
            if (draft.action_type === "create") {
              const coinData = validatedData.chapter_coins?.find(
                (c) => c.chapter_id === draft.draft_id
              );
              // console.log(
              //   "🚀 ~ reviewSubmissionNewFeatures ~ coinData:",
              //   coinData
              // );
              if (!coinData) {
                throw new Error(
                  `No coin data found for draft ${draft.draft_id}`
                );
              }
              const content =
                validateContentType(draft.content as string) === "string"
                  ? draft.content
                  : convertEditorJSToPlainText(draft.content as string);
              const isPublishedNow =
                !validatedData.publish_schedule ||
                !validatedData.publish_schedule.chapter_ids?.includes(
                  draft.draft_id
                );
              const { data: newChapter, error: chapterError } = await (
                await supabase
              )
                .from("chapters")
                .insert({
                  source_novel_id: novel.novel_id,
                  title: draft.title,
                  content: content,
                  word_count: draft.word_count,
                  paragraph_count: draft.paragraph_count,
                  coins: coinData.coins || 0,
                  is_published: isPublishedNow,
                  // chapter_number: chapterNumber++,
                  created_at: new Date().toISOString(),
                  updated_at: new Date().toISOString(),
                  chapter_audio: coinData.chapter_audio,
                })
                .select()
                .single();
              if (chapterError || !newChapter) {
                throw new Error(
                  `Failed to create chapter from draft ${draft.draft_id}: ${chapterError?.message}`
                );
              }
              chapterIdMap.set(draft.draft_id, newChapter.chapter_id);
              if (isPublishedNow) {
                totalCoins += coinData.coins || 0;
              }
              // Jika chapter baru menggantikan chapter yang terjadwal, update schedule
              if (existingChapterSchedule) {
                const { error: scheduleUpdateError } = await (
                  await supabase
                )
                  .from("chapter_publish_schedules")
                  .update({
                    source_chapter_id: newChapter.chapter_id,
                    updated_at: new Date().toISOString(),
                  })
                  .eq("schedule_id", existingChapterSchedule.schedule_id);
                if (scheduleUpdateError) {
                  throw new Error(
                    `Failed to update chapter schedule: ${scheduleUpdateError.message}`
                  );
                }
                if (existingChapterSchedule.source_schedule_summary_id) {
                  updatedScheduleSummaries.add(
                    existingChapterSchedule.source_schedule_summary_id
                  );
                }
              }
            } else if (draft.action_type === "update") {
              //
              const coinData = validatedData.chapter_coins?.find(
                (c) => c.chapter_id === draft.source_chapter_id
              );
              if (!coinData) {
                throw new Error(
                  `No coin data found for chapter ${draft.source_chapter_id}`
                );
              }
              const content =
                validateContentType(draft.content as string) === "string"
                  ? draft.content
                  : convertEditorJSToPlainText(draft.content as string);
              const isPublishedNow =
                !validatedData.publish_schedule ||
                !validatedData.publish_schedule.chapter_ids?.includes(
                  draft.source_chapter_id as number
                );
              const { error: chapterError } = await mod.updateChapter(
                draft.source_chapter_id as number,
                {
                  title: draft.title,
                  content: content,
                  word_count: draft.word_count,
                  paragraph_count: draft.paragraph_count,
                  coins: coinData.coins || 0,
                  is_published: isPublishedNow,
                  updated_at: new Date().toISOString(),
                  chapter_audio: coinData.chapter_audio,
                },
                supabase
              );
              if (chapterError) {
                throw new Error(
                  `Failed to update chapter ${draft.source_chapter_id}: ${chapterError.message}`
                );
              }
              chapterIdMap.set(
                draft.source_chapter_id as number,
                draft.source_chapter_id as number
              );
              if (isPublishedNow) {
                totalCoins += coinData.coins || 0;
              }
              // Tidak perlu update source_chapter_id di chapter_publish_schedules karena chapter_id tetap sama
              if (
                existingChapterSchedule &&
                existingChapterSchedule.source_schedule_summary_id
              ) {
                updatedScheduleSummaries.add(
                  existingChapterSchedule.source_schedule_summary_id
                );
              }
            } else if (draft.action_type === "delete") {
              const { error: chapterError } = await (await supabase)
                .from("chapters")
                .delete()
                .eq("chapter_id", draft.source_chapter_id);
              if (chapterError) {
                throw new Error(
                  `Failed to delete chapter ${draft.source_chapter_id}: ${chapterError.message}`
                );
              }
              // Batalkan schedule untuk chapter ini
              if (existingChapterSchedule) {
                const { error: scheduleCancelError } = await (
                  await supabase
                )
                  .from("chapter_publish_schedules")
                  .update({
                    status: "cancelled",
                    updated_at: new Date().toISOString(),
                  })
                  .eq("schedule_id", existingChapterSchedule.schedule_id);
                if (scheduleCancelError) {
                  throw new Error(
                    `Failed to cancel chapter schedule: ${scheduleCancelError.message}`
                  );
                }
                if (existingChapterSchedule.source_schedule_summary_id) {
                  updatedScheduleSummaries.add(
                    existingChapterSchedule.source_schedule_summary_id
                  );
                }
              }
            }
          }

          // Update coins for existing chapters without drafts if there are changes
          for (const meta of chapterMetadata) {
            const coinData = validatedData.chapter_coins?.find(
              (c) => c.chapter_id === meta.chapter_id
            );
            if (!coinData) {
              // console.log(
              //   `🚀 ~ No coin data provided for chapter ${meta.chapter_id}, skipping update`
              // );
              continue;
            }

            // Bandingkan coins dan chapter_audio untuk mendeteksi perubahan
            const hasCoinChanged = meta.coins !== (coinData.coins || 0);
            const hasAudioChanged =
              meta.chapter_audio !== (coinData.chapter_audio || null);

            if (hasCoinChanged || hasAudioChanged) {
              const { error: chapterUpdateError } = await mod.updateChapter(
                meta.chapter_id,
                {
                  coins: coinData.coins || 0,
                  chapter_audio: coinData.chapter_audio || null,
                  updated_at: new Date().toISOString(),
                },
                supabase
              );
              if (chapterUpdateError) {
                throw new Error(
                  `Failed to update coins for existing chapter ${meta.chapter_id}: ${chapterUpdateError.message}`
                );
              }

              if (meta.is_published && hasCoinChanged) {
                totalCoins += (coinData.coins || 0) - (meta.coins || 0); // Adjust totalCoins based on change
              }
            } else {
              // console.log(
              //   `🚀 ~ No changes for chapter ${meta.chapter_id}, skipping update`
              // );
            }
          }
          for (const summaryId of updatedScheduleSummaries) {
            const { data: pendingSchedules, error: pendingError } = await (
              await supabase
            )
              .from("chapter_publish_schedules")
              .select("schedule_id")
              .eq("source_schedule_summary_id", summaryId)
              .eq("status", "pending");
            if (pendingError) {
              throw new Error(
                `Failed to count pending schadules SISA: ${pendingError.message}`
              );
            }
            const remainingChapters = pendingSchedules.length;
            const newStatus = remainingChapters === 0 ? "completed" : "active";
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
              throw new Error(
                `Gagal memperbarui schedule summary: ${summaryUpdateError.message}`
              );
            }
          }
          // ✅ Update chapter_number berdasarkan urutan chapterMetadata
          const { error } = await mod.updateChapterNumbersOrdered(
            chapterMetadata,
            chapterIdMap,
            novel.novel_id,
            supabase
          );

          if (error) {
            return mapSupabaseError(error, "Failed to update chapter numbers");
          }
        } else {
          // Handle novel yang belum dipublikasikan
          let chapterNumber = 1;
          for (const coin of validatedData.chapter_coins ?? []) {
            const chapter = validatedData?.chapter_coins?.find(
              (ch: any) => ch.chapter_id === coin.chapter_id
            );
            if (!chapter) {
              throw new Error(
                `Chapter tidak ditemukan untuk ID ${coin.chapter_id}`
              );
            }
            const { data: chapterData, error: chapterFetchError } = await (
              await supabase
            )
              .from("chapters")
              .select("content, word_count, paragraph_count")
              .eq("chapter_id", coin.chapter_id)
              .single();
            if (chapterFetchError || !chapterData) {
              throw new Error(
                `Gagal mengambil konten chapter ${coin.chapter_id}: ${chapterFetchError?.message}`
              );
            }
            const content =
              validateContentType(chapterData.content) === "string"
                ? chapterData.content
                : normalizeTextPreserveLeadingSpaces(
                    convertEditorJSToPlainText(chapterData.content)
                  );
            const isPublishedNow =
              !validatedData.publish_schedule ||
              !validatedData.publish_schedule.chapter_ids?.includes(
                coin.chapter_id
              );
            const { error: chapterError } = await mod.updateChapter(
              coin.chapter_id,
              {
                coins: coin.coins,
                is_published: isPublishedNow,
                chapter_number: chapterNumber,
                updated_at: new Date().toISOString(),
                content: content,
                word_count: chapterData.word_count,
                paragraph_count: chapterData.paragraph_count,
                ...(coin.chapter_audio && {
                  chapter_audio: coin.chapter_audio,
                }),
              },
              supabase
            );
            if (chapterError) {
              throw new Error(
                `Gagal memperbarui chapter ${coin.chapter_id}: ${chapterError.message}`
              );
            }
            chapterIdMap.set(coin.chapter_id, coin.chapter_id);
            if (isPublishedNow) {
              totalCoins += coin.coins;
            }
            chapterNumber += 1;
          }
        }

        // Handle publish schedule
        if (
          validatedData.publish_schedule &&
          validatedData.publish_schedule.chapter_ids
        ) {
          const { interval, chapter_ids, custom_schadules } =
            validatedData.publish_schedule;
          const now = new Date();
          let endDate = new Date();

          if (interval === "custom") {
            // Untuk custom, gunakan tanggal dari custom_schadules
            const customDates = custom_schadules!.map(
              (s) => new Date(s.custom_date!)
            );
            if (customDates.length === 0) {
              throw new Error("No valid custom dates provided");
            }
            const startDate = new Date(
              Math.min(...customDates.map((d) => d.getTime()))
            );
            endDate = new Date(
              Math.max(...customDates.map((d) => d.getTime()))
            );
          } else {
            // Untuk daily/weekly
            endDate = new Date(now);
            if (interval === "daily") {
              endDate.setDate(now.getDate() + chapter_ids.length - 1);
            } else if (interval === "weekly") {
              endDate.setDate(now.getDate() + (chapter_ids.length - 1) * 7);
            }
          }

          endSchedulePubDate = endDate;

          // Cek apakah chapter_ids sudah terjadwal di schedule lain
          const {
            data: existingChapterSchedules,
            error: existingSchedulesError,
          } = await (await supabase)
            .from("chapter_publish_schedules")
            .select("source_chapter_id, source_schedule_summary_id")
            .in("source_chapter_id", chapter_ids)
            .eq("status", "pending");
          if (existingSchedulesError) {
            throw new Error(
              `Gagal memeriksa schedule chapter yang ada: ${existingSchedulesError.message}`
            );
          }

          const scheduledChapterIdsOnce = new Set(
            existingChapterSchedules.map((s: any) => s.source_chapter_id)
          );
          const newChapterIds = chapter_ids.filter(
            (id) => !scheduledChapterIdsOnce.has(id)
          );

          if (newChapterIds.length > 0) {
            // Buat schedule summary baru untuk chapter yang belum terjadwal
            const { data: scheduleSummary, error: summaryError } = await (
              await supabase
            )
              .from("publish_schedule_summaries")
              .insert({
                source_submission_id: submission_id,
                source_novel_id: novel.novel_id,
                interval_type: interval,
                total_chapters: newChapterIds.length,
                remaining_chapters: newChapterIds.length,
                status: "active",
                start_date:
                  interval === "custom"
                    ? new Date(
                        Math.min(
                          ...custom_schadules!.map((s) =>
                            new Date(s.custom_date!).getTime()
                          )
                        )
                      ).toISOString()
                    : now.toISOString(),
                end_date: endDate.toISOString(),
                publish_notes: `Scheduled for ${interval} publication`,

                created_at: now.toISOString(),
                updated_at: now.toISOString(),
              })
              .select()
              .single();
            if (summaryError || !scheduleSummary) {
              throw new Error(
                `Failed to create schedule summary: ${summaryError?.message}`
              );
            }
            scheduleSummaryId = scheduleSummary.schedule_summary_id;

            // Hitung schedule untuk setiap chapter baru
            const schedules: any[] = [];
            if (interval === "custom") {
              // Gunakan custom_date untuk setiap chapter
              for (const schedule of custom_schadules!) {
                const chapterId = schedule.chapter_id!;
                const mappedChapterId =
                  chapterIdMap.get(chapterId) || chapterId;
                if (!newChapterIds.includes(chapterId)) continue; // Skip jika sudah terjadwal
                schedules.push({
                  source_submission_id: submission_id,
                  source_chapter_id: mappedChapterId,
                  source_novel_id: novel.novel_id,
                  source_schedule_summary_id: scheduleSummaryId,
                  scheduled_publish_at: new Date(
                    schedule.custom_date!
                  ).toISOString(),
                  status: "pending",
                  created_at: now.toISOString(),
                  updated_at: now.toISOString(),
                });
              }
            } else {
              // Untuk daily/weekly
              let currentDate = new Date(now);
              for (let i = 0; i < newChapterIds.length; i++) {
                const chapterId = newChapterIds[i];
                const mappedChapterId =
                  chapterIdMap.get(chapterId) || chapterId;
                schedules.push({
                  source_submission_id: submission_id,
                  source_chapter_id: mappedChapterId,
                  source_novel_id: novel.novel_id,
                  source_schedule_summary_id: scheduleSummaryId,
                  scheduled_publish_at: currentDate.toISOString(),
                  status: "pending",
                  created_at: now.toISOString(),
                  updated_at: new Date().toISOString(),
                });
                currentDate.setDate(
                  currentDate.getDate() + (interval === "daily" ? 1 : 7)
                );
              }
            }

            const { error: scheduleError } = await (await supabase)
              .from("chapter_publish_schedules")
              .insert(schedules);
            if (scheduleError) {
              throw new Error(
                `Gagal membuat schedule publikasi: ${scheduleError.message}`
              );
            }
            scheduledChapterIds = newChapterIds.map(
              (id) => chapterIdMap.get(id) || id
            );
            endSchedulePubDate = endDate;
          }

          // Update schedule summary yang ada untuk chapter yang sudah terjadwal
          for (const schedule of existingChapterSchedules) {
            if (schedule.source_schedule_summary_id) {
              updatedScheduleSummaries.add(schedule.source_schedule_summary_id);
            }
          }
        }

        // Update novel stats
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
        const { error: novelStatsError } = await (await supabase)
          .from("novels")
          .update({ total_chapters: totalChapters, total_words: totalWords })
          .eq("novel_id", novel.novel_id);
        if (novelStatsError) {
          throw new Error(
            `Gagal memperbarui statistik novel: ${novelStatsError.message}`
          );
        }
      } else {
        // Handle penolakan
        const { error: novelError } = await mod.updateNovel(
          novel.novel_id,
          { submission_status: "rejected" },
          supabase
        );
        if (novelError) {
          throw new Error(`Gagal memperbarui novel: ${novelError.message}`);
        }
        //TODO: CHECK!! Batalkan schedule untuk submission ini
        const { error: scheduleCancelError } = await (await supabase)
          .from("chapter_publish_schedules")
          .update({ status: "cancelled", updated_at: new Date().toISOString() })
          .eq("source_submission_id", submission_id)
          .eq("status", "pending");
        if (scheduleCancelError && scheduleCancelError.code !== "PGRST116") {
          throw new Error(
            `Gagal membatalkan schedule: ${scheduleCancelError.message}`
          );
        }
        const { error: summaryCancelError } = await (await supabase)
          .from("publish_schedule_summaries")
          .update({ status: "cancelled", updated_at: new Date().toISOString() })
          .eq("source_submission_id", submission_id)
          .eq("status", "active");
        if (summaryCancelError && summaryCancelError.code !== "PGRST116") {
          throw new Error(
            `Gagal membatalkan summary schedule: ${summaryCancelError.message}`
          );
        }
      }

      // Update status draft
      if (isPublished) {
        if (novelDraft) {
          const { error: novelDraftError } = await (
            await supabase
          )
            .from("novel_drafts")
            .update({
              is_active: false,
              status: validatedData.status,
              reviewed_by_id: userId,
              review_comments: validatedData.notes || null,
              source_submission_id: submission_id,
              updated_at: new Date().toISOString(),
            })
            .eq("draft_id", novelDraft.draft_id);
          if (novelDraftError) {
            throw new Error(
              `Gagal memperbarui status draft novel: ${novelDraftError.message}`
            );
          }
        }

        if (chapterDrafts.length > 0) {
          const { error: chapterDraftsError } = await (
            await supabase
          )
            .from("chapter_drafts")
            .update({
              is_active: false,
              status: validatedData.status,
              reviewed_by_id: userId,
              review_comments: validatedData.notes || null,
              source_submission_id: submission_id,
              updated_at: new Date().toISOString(),
            })
            .eq("source_novel_id", novel.novel_id)
            .eq("is_active", true)
            .eq("status", "pending");
          if (chapterDraftsError) {
            throw new Error(
              `Gagal memperbarui status draft chapter: ${chapterDraftsError.message}`
            );
          }
        }
      }

      // Create notifications
      const notificationType =
        validatedData.status === "approved"
          ? "review_approved"
          : "review_rejected";
      const scheduleNote = validatedData.publish_schedule
        ? ` Chapters will be published ${validatedData.publish_schedule.interval} until ${endSchedulePubDate}.`
        : "";
      const notificationMessage = `Your ${isPublished ? "Updated Workspaces as Draft" : "novel"} on '${novel.title}' has been ${validatedData.status}.${scheduleNote} Notes: ${validatedData.notes || "No notes provided"}`;
      const notification = {
        source_user_id: novel.source_creator_id,
        type: notificationType,
        title: `Novel ${validatedData.status}`,
        message: notificationMessage,
        redirect_url: `/https:fiksiplus.com/reviews/${reviewData.review_id}`,
      };
      const { error: creatorNotifError } = await mod.createNotification(
        notification,
        supabase
      );
      if (creatorNotifError) {
        throw new Error(
          `Failed to create creator notification: ${creatorNotifError.message}`
        );
      }

      if (novel.is_collaborative && novel.source_team_id) {
        const { data: members, error: membersError } =
          await mod.findTeamMembersByTeamID(novel.source_team_id, supabase);
        if (membersError) {
          throw new Error(
            `Failed to fetch team members: ${membersError.message}`
          );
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
              throw new Error(
                `Failed to create team notification: ${teamNotifError.message}`
              );
            }
          }
        }
      }

      return {
        message: `Submission berhasil direview${validatedData.publish_schedule ? " dengan jadwal publikasi" : ""}`,
        payload: {
          data: {
            review_id: reviewData.review_id,
            submission_id,
            novel_id: submission.source_novel_id,
            submission_status: newSubmissionStatus,
            submitted_at: submission.submitted_at,
            schadules_chapter_ids:
              validatedData.publish_schedule?.chapter_ids || [],
          },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    } catch (err: any) {
      // console.log("🚀 ~ Error:", err);
      return mapSupabaseError(err, "Gagal mereview submission");
    }
  } catch (err: any) {
    // console.log("🚀 ~ Error:", err);
    return mapSupabaseError(err, "Gagal mereview submission");
  }
};
export async function getLastSubmissionAndDrafts(
  cookies: CookiesInstance,
  novel_id: number,
  session: Session
): Promise<APIResponse<DraftHistoryResponse | null>> {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(cookies);
    const novelMod = newNovelModules();

    const { data: novel, error: novelErr } = await novelMod.findNovelByID(
      novel_id,
      supabase
    );
    if (novelErr || !novel) {
      return mapSupabaseError(novelErr, "Novel not found");
    }

    const ownershipError = await validateOwnership(
      novel,
      session,
      novelMod,
      supabase
    );
    if (ownershipError) return ownershipError;

    const { data: submission, error: submissionErr } =
      await novelMod.findLatestSubmisssion(novel_id, supabase);
    // console.log("🚀 ~ submission:", submission);
    if (submissionErr || !submission) {
      // console.log("🚀 ~ submissionErr:", submissionErr);

      return mapSupabaseError(submissionErr, "No previous submission found");
    }

    const { data: summaryChange, error } = await (
      await supabase
    ).rpc("get_novel_summary_changes", { novel_id });
    // console.log("🚀 ~ summaryChange:", summaryChange);

    if (error) {
      // console.log("🚀 ~ error:", error);
      return mapSupabaseError(error, "Failed to get summary changes");
    }

    const response: DraftHistoryResponse = {
      submission,
      summary_changes: summaryChange || null,
    };

    return {
      message: "Last submission and drafts fetched successfully",
      payload: { data: response, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to fetch last submission and drafts");
  }
}
async function validateNovelSubmission(
  novel: any,
  novel_id: number,
  mod: NovelModules,
  supabase: SupabaseServerInstance
): Promise<APIResponse<any> | null> {
  const missingFields: string[] = [];
  if (!novel.description) missingFields.push("description");
  if (!novel.cover) missingFields.push("cover");
  if (!novel.rate_age) missingFields.push("rate_age");

  const { data: genreCount, error: genreError } =
    await mod.countGenresByNovelId(novel_id, supabase);
  if (genreError) {
    return mapSupabaseError(genreError, "Failed to count genres");
  }
  if (genreCount === 0) missingFields.push("genres");

  if (missingFields.length > 0) {
    return {
      message: `Missing required fields: ${missingFields.join(", ")}`,
      payload: {
        data: null,
        errors: [
          { message: "Missing fields", field: missingFields.join(", ") },
        ],
      },
      status: "error",
      status_code: 400,
    };
  }

  return null;
}

export async function submitNovel(
  cookies: CookiesInstance,
  novel_id: number,
  data: SubmitNovelRequest,
  session: Session
): Promise<APIResponse<SubmitNovelResponse | null>> {
  try {
    // console.log("🚀 ~ submitNovel ~ data Request Processed:", data);
    const validatedData = SubmitNovelRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(cookies);
    const mod = newNovelModules();
    const userId = session.user.user_id;
    // console.log("PREPARTION FOR SUBMITTED NOVEL");
    if (!userId) return MISSING_SESSION;

    // Find novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novel_id,
      supabase
    );
    if (novelError || !novel) {
      // console.log("🚀 ~ novelError:", novelError);
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validate ownership
    const ownershipError = await validateOwnership(
      novel,
      session,
      mod,
      supabase
    );
    if (ownershipError) return ownershipError;

    // Validate submission
    const submissionError = await validateNovelSubmission(
      novel,
      novel_id,
      mod,
      supabase
    );
    if (submissionError) return submissionError;

    // Check active submission
    const { data: activeSubmission, error: activeError } =
      await mod.findActiveSubmission(novel_id, supabase);
    if (activeError) {
      // console.log("🚀 ~ activeError:", activeError);
      return mapSupabaseError(activeError, "Failed to check active submission");
    }
    if (activeSubmission) {
      return {
        message: "Cannot submit: an active submission is pending",
        payload: {
          data: null,
          errors: [
            { message: "Active submission exists", field: "submission_status" },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    // Validate chapter order
    if (validatedData.chapter_order && validatedData.chapter_order.length > 0) {
      const { data: chapterData, error: chapterError } = await (
        await supabase
      ).rpc("validate_chapter_order", {
        p_novel_id: novel_id,
        p_chapter_order: validatedData.chapter_order,
      });
      if (chapterError || !chapterData) {
        // console.log("🚀 ~ chapterError:", chapterError);
        return mapSupabaseError(chapterError, "Invalid chapter order");
      }
    }

    // Find previous submission
    const { data: prevSubmission, error: prevError } =
      await mod.findPreviousSubmission(novel_id, supabase);
    if (prevError) {
      // console.log("🚀 ~ prevError:", prevError);
      return mapSupabaseError(prevError, "Failed to check previous submission");
    }

    // Create submission
    const submission = {
      source_novel_id: novel_id,
      submission_notes: validatedData.submission_notes || null,
      submission_status: "in_review" as SubmissionStatus,
      source_submitted_by_id: userId,
      source_parent_submission_id: prevSubmission?.submission_id,
      chapter_order: validatedData.chapter_order || null,
    };
    // console.log("🚀 ~ submission:", submission);

    const { data: submissionData, error: createError } =
      await mod.createSubmission(submission, supabase);
    if (createError || !submissionData) {
      // console.log("🚀 ~ createError:", createError);
      return mapSupabaseError(createError, "Failed to create submission");
    }

    // Update novel
    const { error: updateError } = await mod.updateNovel(
      novel_id,
      {
        submission_status: "in_review",
        last_updated: new Date().toISOString(),
      },
      supabase
    );
    if (updateError) {
      // console.log("🚀 ~ updateError:", updateError);
      return mapSupabaseError(updateError, "Failed to update novel");
    }

    return {
      message: "Novel submitted successfully",
      payload: {
        data: {
          submission_id: submissionData.submission_id,
          novel_id: submissionData.source_novel_id,
          submission_status: submissionData.submission_status,
          // chapter_order: submissionData.chapter_order || [],
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Failed to submit novel");
  }
}

export async function reSubmitNovel(
  cookies: CookiesInstance,
  novel_id: number,
  data: ReSubmitNovelRequest,
  session: Session
): Promise<APIResponse<ReSubmitNovelResponse | null>> {
  try {
    const validatedData = ReSubmitNovelRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(cookies);
    const mod = newNovelModules();
    const userId = session.user.user_id;

    if (!userId) return MISSING_SESSION;

    // Find novel
    const { data: novel, error: novelError } = await mod.findNovelByID(
      novel_id,
      supabase
    );
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // Validate ownership
    const ownershipError = await validateOwnership(
      novel,
      session,
      mod,
      supabase
    );
    if (ownershipError) return ownershipError;

    // Validate submission
    const submissionError = await validateNovelSubmission(
      novel,
      novel_id,
      mod,
      supabase
    );
    if (submissionError) return submissionError;

    // Check active submission
    const { data: activeSubmission, error: activeError } =
      await mod.findActiveSubmission(novel_id, supabase);
    if (activeError) {
      return mapSupabaseError(activeError, "Failed to check active submission");
    }
    if (activeSubmission) {
      return {
        message: "Cannot re-submit: an active submission is pending",
        payload: {
          data: null,
          errors: [
            { message: "Active submission exists", field: "submission_status" },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    // Find latest rejected submission
    const { data: prevSubmission, error: prevError } =
      await mod.findLatestRejectedSubmission(novel_id, supabase);
    if (prevError) {
      return mapSupabaseError(prevError, "Failed to check previous submission");
    }
    if (!prevSubmission) {
      return {
        message: "Cannot re-submit: no previous rejected submission found",
        payload: {
          data: null,
          errors: [
            { message: "No rejected submission", field: "submission_status" },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }
    if (
      novel.updated_at &&
      new Date(novel.updated_at) <= new Date(prevSubmission.submitted_at)
    ) {
      return {
        message: "Novel has not been updated since last rejection",
        payload: {
          data: null,
          errors: [
            { message: "No updates since rejection", field: "last_updated" },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    // Validate chapter order
    if (validatedData.chapter_order && validatedData.chapter_order.length > 0) {
      const { data: chapterData, error: chapterError } = await (
        await supabase
      ).rpc("validate_chapter_order", {
        p_novel_id: novel_id,
        p_chapter_order: validatedData.chapter_order,
      });
      if (chapterError || !chapterData) {
        // console.log("🚀 ~ chapterError:", chapterError);
        return mapSupabaseError(chapterError, "Invalid chapter order");
      }
    }

    // Create new submission
    const submission = {
      source_novel_id: novel_id,
      submission_notes: validatedData.submission_notes,
      submission_status: "in_review" as SubmissionStatus,
      source_submitted_by_id: userId,
      source_parent_submission_id: prevSubmission.submission_id,
      chapter_order: validatedData.chapter_order || null,
      submitted_at: new Date().toISOString(),
    };

    const { data: submissionData, error: createError } =
      await mod.createSubmission(submission, supabase);
    if (createError || !submissionData) {
      return mapSupabaseError(createError, "Failed to create submission");
    }

    // Update novel
    const { error: updateError } = await mod.updateNovel(
      novel_id,
      {
        submission_status: "in_review",
        last_updated: new Date().toISOString(),
      },
      supabase
    );
    if (updateError) {
      return mapSupabaseError(updateError, "Failed to update novel");
    }

    return {
      message: "Novel re-submitted successfully",
      payload: {
        data: {
          submission_id: submissionData.submission_id,
          novel_id: submissionData.source_novel_id,
          submission_status: submissionData.submission_status,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to re-submit novel");
  }
}
