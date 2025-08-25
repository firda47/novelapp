import { APIResponse, mapSupabaseError } from "@/src/types/api";
import { parserHeader } from "@/src/utils/editor-js";
import { Session } from "next-auth";
import { cookies } from "next/headers";
import { newNovelModules } from "../../config/supabase/modules/novels_module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import { UpdateChapterRequest, ChapterResponse } from "../../dtos/novel-dto";
import { UpdateChapterRequestSchema } from "../../validations/novel-validation";
import { CookiesInstance } from "@/src/types";
interface ChapterDraftData {
  source_chapter_id?: number;
  source_novel_id: number;
  created_by_id: number | undefined;
  action_type: "create" | "update" | "delete";
  title: any;
  content: string;
  word_count: number;
  paragraph_count: number;
  status: "pending" | "approved" | "rejected";
  is_active: boolean;
  created_at: string;
  updated_at: string;
  original_data?: {
    title: string;
    content: string;
    word_count: number;
    paragraph_count: number;
  };
}

// export const updateChapter = async (
//   ck: ReturnType<typeof cookies>,
//   novelId: number,
//   chapterId: number, // bisa chapter_id asli atau draft_id dari draft create
//   data: UpdateChapterRequest,
//   session: Session
// ): Promise<APIResponse<ChapterResponse | null>> => {
//   console.log("🚀 ~ updateChapter ~ chapterId:", chapterId);
//   console.log("🚀 ~ updateChapter ~ novelId:", novelId);

//   try {
//     const validatedData = UpdateChapterRequestSchema.parse(data);
//     const supabase = createClientWitoutCookies(ck);
//     const mod = newNovelModules();

//     // 1. Cek apakah chapterId ini adalah draft create
//     const { data: draftCreate, error: draftCreateError } = await (
//       await(await supabase)
//     )
//       .from("chapter_drafts")
//       .select("draft_id")
//       .eq("draft_id", chapterId)
//       .eq("source_novel_id", novelId)
//       .eq("action_type", "create")
//       .eq("is_active", true)
//       .eq("status", "pending")
//       .single();

//     // 2. Ambil data novel
//     const { data: novel, error: novelError } = await (await supabase)
//       .from("novels")
//       .select("*")
//       .eq("novel_id", novelId)
//       .single();
//     if (novelError || !novel) {
//       return mapSupabaseError(novelError, "Novel not found");
//     }

//     // 3. Validasi akses
//     if (novel.is_collaborative && novel.source_team_id) {
//       const { data: member, error: memberError } = await (await supabase)
//         .from("team_members")
//         .select("role")
//         .eq("source_team_id", novel.source_team_id)
//         .eq("source_user_id", session.user.user_id)
//         .single();
//       if (
//         memberError ||
//         !member ||
//         !["writer", "editor"].includes(member.role)
//       ) {
//         return {
//           message: "Only writer or editor can edit chapters",
//           payload: {
//             data: null,
//             errors: [{ message: "Only writer or editor", field: "role" }],
//           },
//           status: "error",
//           status_code: 403,
//         };
//       }
//     } else if (novel.source_creator_id !== session.user.user_id) {
//       return {
//         message: "User is not the novel creator",
//         payload: {
//           data: null,
//           errors: [
//             {
//               message: "User is not the novel creator",
//               field: "source_creator_id",
//             },
//           ],
//         },
//         status: "error",
//         status_code: 403,
//       };
//     }

//     // 4. Parse content dan ambil title
//     let title;
//     try {
//       const parsedHeader = parserHeader(data.content);
//       if (parsedHeader.length !== 1) {
//         return {
//           message: "Exactly one header block is required",
//           payload: {
//             data: null,
//             errors: [
//               {
//                 message: "Exactly one header block is required",
//                 field: "content",
//               },
//             ],
//           },
//           status: "error",
//           status_code: 400,
//         };
//       }
//       title = parsedHeader[0].data.text;
//     } catch (err) {
//       return {
//         message: "Invalid EditorJS JSON",
//         payload: {
//           data: null,
//           errors: [{ message: "Invalid EditorJS JSON", field: "content" }],
//         },
//         status: "error",
//         status_code: 400,
//       };
//     }

//     // 6. Jika update terhadap draft `create`
//     if (draftCreate) {
//       const { data: updatedDraft, error: updateError } = await (
//         await supabase
//       )
//         .from("chapter_drafts")
//         .update({
//           title,
//           content: validatedData.content,
//           word_count: validatedData.word_count,
//           paragraph_count: validatedData.paragraph_count,
//           updated_at: new Date().toISOString(),
//         })
//         .eq("draft_id", chapterId)
//         .select()
//         .single();

//       if (updateError || !updatedDraft) {
//         return mapSupabaseError(updateError, "Failed to update chapter draft");
//       }

//       return {
//         message: "Draft chapter (create) updated successfully",
//         payload: {
//           data: {
//             chapter_id: updatedDraft.draft_id,
//             source_novel_id: updatedDraft.source_novel_id,
//             title: updatedDraft.title,
//             content: updatedDraft.content,
//             word_count: updatedDraft.word_count,
//             paragraph_count: updatedDraft.paragraph_count,
//             created_at: updatedDraft.created_at,
//             updated_at: updatedDraft.updated_at,
//             is_published: false,
//           },
//           errors: [],
//         },
//         status: "success",
//         status_code: 200,
//       };
//     }

//     // 7. Cek apakah novel sudah dipublish / pernah disetujui
//     const { data: isNeverApproved, error: rpcError } = await (
//       await supabase
//     ).rpc("is_novel_never_approved", {
//       novel_id: novel.novel_id,
//     });
//     if (rpcError) {
//       return mapSupabaseError(
//         rpcError,
//         "Failed to check novel approval status"
//       );
//     }

//     // 9. Jika novel sudah publish → buat/update draft update
//     if (novel.is_published_to_app || !isNeverApproved) {
//       const { data: existingDraft, error: existingDraftError } = await (
//         await supabase
//       )
//         .from("chapter_drafts")
//         .select("*")
//         .eq("draft_id", chapterId)
//         .eq("source_novel_id", novelId)
//         .eq("is_active", true)
//         .eq("status", "pending")
//         .in("action_type", ["create", "update"])
//         .single();

//       let draftData: ChapterDraftData = {
//         source_chapter_id: existingDraft
//           ? existingDraft.source_chapter_id
//           : chapterId,
//         source_novel_id: novelId,
//         created_by_id: session.user.user_id,
//         action_type: "update",
//         title: title,
//         content: validatedData.content,
//         word_count: validatedData.word_count,
//         paragraph_count: validatedData.paragraph_count,

//         status: "pending",
//         is_active: true,
//         created_at: new Date().toISOString(),
//         updated_at: new Date().toISOString(),
//       };

//       let draft;
//       if (existingDraft) {
//         draftData.original_data = {
//           title: existingDraft.title,
//           content: existingDraft.content,
//           word_count: existingDraft.word_count,
//           paragraph_count: existingDraft.paragraph_count,
//         };
//         const { data: updatedDraft, error: updateDraftError } = await (
//           await supabase
//         )
//           .from("chapter_drafts")
//           .update(draftData)
//           .eq("draft_id", existingDraft.draft_id)
//           .select()
//           .single();
//         if (updateDraftError || !updatedDraft) {
//           return mapSupabaseError(
//             updateDraftError,
//             "Failed to update chapter draft"
//           );
//         }
//         draft = updatedDraft;
//       } else {
//         console.log("🚀 ~ updateChapter ~ existingDraft:", existingDraft);

//         // 8. Ambil data chapter asli
//         const { data: chapter, error: chapterError } =
//           await mod.findChapterByIDAndNovelID(
//             novelId,
//             existingDraft.source_chapter_id,
//             supabase
//           );
//         if (chapterError || !chapter) {
//           return mapSupabaseError(chapterError, "Chapter not found");
//         }
//         if (draftData && chapter) {
//           draftData.original_data = {
//             title: chapter.title,
//             content: chapter.content,
//             word_count: chapter.word_count,
//             paragraph_count: chapter.paragraph_count,
//           };
//         }
//         const { data: newDraft, error: newDraftError } = await (await supabase)
//           .from("chapter_drafts")
//           .insert(draftData)
//           .select()
//           .single();
//         if (newDraftError || !newDraft) {
//           return mapSupabaseError(
//             newDraftError,
//             "Failed to create chapter draft"
//           );
//         }
//         draft = newDraft;
//       }

//       return {
//         message: "Chapter update request submitted for review",
//         payload: {
//           data: {
//             chapter_id: chapterId,
//             source_novel_id: draft.source_novel_id,
//             title: draft.title,
//             content: draft.content,
//             word_count: draft.word_count,
//             paragraph_count: draft.paragraph_count,
//             created_at: draft.created_at,
//             updated_at: draft.updated_at,
//             is_published: false,
//           },
//           errors: [],
//         },
//         status: "success",
//         status_code: 200,
//       };
//     }

//     // 8. Ambil data chapter asli
//     const { data: chapter, error: chapterError } =
//       await mod.findChapterByIDAndNovelID(novelId, chapterId, supabase);
//     if (chapterError || !chapter) {
//       return mapSupabaseError(chapterError, "Chapter not found");
//     }
//     // 5. Cek judul duplikat
//     const { data: existingTitles, error: titleError } =
//       await mod.isExistingUpdateChapterTitle(
//         novelId,
//         chapterId,
//         title,
//         supabase
//       );
//     if (titleError) {
//       return mapSupabaseError(titleError, "Failed to check title uniqueness");
//     }
//     if (existingTitles && existingTitles.length > 0) {
//       return {
//         message: "Chapter title already exists in this novel",
//         payload: {
//           data: null,
//           errors: [
//             {
//               message: "Chapter title already exists in this novel",
//               field: "title",
//             },
//           ],
//         },
//         status: "error",
//         status_code: 400,
//       };
//     }
//     // 10. Update langsung ke chapter jika novel belum publish
//     const chapterUpdates = {
//       title: title,
//       content: validatedData.content,
//       word_count: validatedData.word_count,
//       paragraph_count: validatedData.paragraph_count,
//       updated_at: new Date().toISOString(),
//       ...(chapter.is_published ? { is_published: false } : {}),
//     };

//     const { data: updatedChapter, error: updateChapterError } = await (
//       await supabase
//     )
//       .from("chapters")
//       .update(chapterUpdates)
//       .eq("chapter_id", chapterId)
//       .select()
//       .single();

//     if (updateChapterError || !updatedChapter) {
//       return mapSupabaseError(updateChapterError, "Failed to update chapter");
//     }

//     const wordDifference = validatedData.word_count - chapter.word_count;
//     const novelUpdates = {
//       total_words: novel.total_words + wordDifference,
//       last_updated: new Date().toISOString(),
//     };

//     const { error: novelUpdateError } = await (await supabase)
//       .from("novels")
//       .update(novelUpdates)
//       .eq("novel_id", novelId);
//     if (novelUpdateError) {
//       return mapSupabaseError(novelUpdateError, "Failed to update novel");
//     }

//     return {
//       message: "Chapter updated successfully",
//       payload: {
//         data: {
//           chapter_id: updatedChapter.chapter_id,
//           source_novel_id: updatedChapter.source_novel_id,
//           title: updatedChapter.title,
//           content: updatedChapter.content,
//           word_count: updatedChapter.word_count,
//           paragraph_count: updatedChapter.paragraph_count,
//           created_at: updatedChapter.created_at,
//           updated_at: updatedChapter.updated_at,
//           is_published: updatedChapter.is_published,
//         },
//         errors: [],
//       },
//       status: "success",
//       status_code: 200,
//     };
//   } catch (err: any) {
//     return mapSupabaseError(err, "Failed to update chapter");
//   }
// };

//

export const updateChapter = async (
  ck: CookiesInstance,
  novelId: number,
  chapterId: number, // Can be draft_id or source_chapter_id
  data: UpdateChapterRequest,
  session: Session
): Promise<APIResponse<ChapterResponse | null>> => {
  try {
    const validatedData = UpdateChapterRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();

    // 1. Parse content and extract title
    let title;
    try {
      const parsedHeader = parserHeader(data.content);
      if (parsedHeader.length !== 1) {
        return {
          message: "Exactly one header block is required",
          payload: {
            data: null,
            errors: [
              {
                message: "Exactly one header block is required",
                field: "content",
              },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }
      title = parsedHeader[0].data.text;
    } catch (err) {
      return {
        message: "Invalid EditorJS JSON",
        payload: {
          data: null,
          errors: [{ message: "Invalid EditorJS JSON", field: "content" }],
        },
        status: "error",
        status_code: 400,
      };
    }

    // 2. Fetch novel data
    const { data: novel, error: novelError } = await (await supabase)
      .from("novels")
      .select("*")
      .eq("novel_id", novelId)
      .single();
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // 3. Validate access
    if (novel.is_collaborative && novel.source_team_id) {
      const { data: member, error: memberError } = await (await supabase)
        .from("team_members")
        .select("role")
        .eq("source_team_id", novel.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .single();
      if (!member || !["writer", "editor"].includes(member.role)) {
        return {
          message: "Only writer or editor can edit chapters",
          payload: {
            data: null,
            errors: [{ message: "Only writer or editor", field: "role" }],
          },
          status: "error",
          status_code: 403,
        };
      }
    } else if (novel.source_creator_id !== session.user.user_id) {
      return {
        message: "User is not the novel creator",
        payload: {
          data: null,
          errors: [
            {
              message: "User is not the novel creator",
              field: "source_creator_id",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    // 4. Check if chapterId is a draft_id
    const { data: draft, error: draftError } = await (await supabase)
      .from("chapter_drafts")
      .select("*")
      .eq("draft_id", chapterId)
      .eq("source_novel_id", novelId)
      .eq("is_active", true)
      .eq("status", "pending")
      .in("action_type", ["create", "update"])
      .single();

    // 5. Handle draft update for create or update action
    if (draft) {
      const updatedDraftData: ChapterDraftData = {
        title,
        content: validatedData.content,
        word_count: validatedData.word_count,
        paragraph_count: validatedData.paragraph_count,
        updated_at: new Date().toISOString(),
        source_novel_id: novelId,
        created_by_id: session.user.user_id,
        action_type: draft.action_type,
        status: "pending",
        is_active: true,
        created_at: draft.created_at,
      };
      if (draft.action_type === "update" && draft.source_chapter_id) {
        updatedDraftData.source_chapter_id = draft.source_chapter_id;
      }

      const { data: updatedDraft, error: updateDraftError } = await (
        await supabase
      )
        .from("chapter_drafts")
        .update(updatedDraftData)
        .eq("draft_id", chapterId)
        .select()
        .single();

      if (updateDraftError || !updatedDraft) {
        return mapSupabaseError(
          updateDraftError,
          "Failed to update chapter draft"
        );
      }

      return {
        message: `Draft chapter (${draft.action_type}) updated successfully`,
        payload: {
          data: {
            chapter_id: updatedDraft.draft_id, // Alias as chapter_id
            source_novel_id: updatedDraft.source_novel_id,
            title: updatedDraft.title,
            content: updatedDraft.content,
            word_count: updatedDraft.word_count,
            paragraph_count: updatedDraft.paragraph_count,
            created_at: updatedDraft.created_at,
            updated_at: updatedDraft.updated_at,
            is_published: false,
          },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    // 6. If not a draft, check if chapterId is a valid source_chapter_id
    const { data: chapter, error: chapterError } =
      await mod.findChapterByIDAndNovelID(novelId, chapterId, supabase);
    if (chapterError || !chapter) {
      return mapSupabaseError(chapterError, "Chapter not found");
    }

    // 7. Check for duplicate title
    const { data: existingTitles, error: titleError } =
      await mod.isExistingUpdateChapterTitle(
        novelId,
        chapterId,
        title,
        supabase
      );
    if (titleError) {
      return mapSupabaseError(titleError, "Failed to check title uniqueness");
    }
    if (existingTitles && existingTitles.length > 0) {
      return {
        message: "Chapter title already exists in this novel",
        payload: {
          data: null,
          errors: [
            {
              message: "Chapter title already exists in this novel",
              field: "title",
            },
          ],
        },
        status: "error",
        status_code: 400,
      };
    }

    // 8. Check if novel is published or has been approved
    const { data: isNeverApproved, error: rpcError } = await (
      await supabase
    ).rpc("is_novel_never_approved", { novel_id: novel.novel_id });
    if (rpcError) {
      return mapSupabaseError(
        rpcError,
        "Failed to check novel approval status"
      );
    }

    // 9. If novel is published or has been approved, create/update draft
    if (novel.is_published_to_app || !isNeverApproved) {
      const { data: existingDraft, error: existingDraftError } = await (
        await supabase
      )
        .from("chapter_drafts")
        .select("*")
        .eq("source_chapter_id", chapterId)
        .eq("source_novel_id", novelId)
        .eq("is_active", true)
        .eq("status", "pending")
        .eq("action_type", "update")
        .single();

      const draftData: ChapterDraftData = {
        source_chapter_id: chapterId,
        source_novel_id: novelId,
        created_by_id: session.user.user_id,
        action_type: "update",
        title,
        content: validatedData.content,
        word_count: validatedData.word_count,
        paragraph_count: validatedData.paragraph_count,
        original_data: {
          title: chapter.title,
          content: chapter.content,
          word_count: chapter.word_count,
          paragraph_count: chapter.paragraph_count,
        },
        status: "pending",
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      let draft;
      if (existingDraft) {
        const { data: updatedDraft, error: updateDraftError } = await (
          await supabase
        )
          .from("chapter_drafts")
          .update(draftData)
          .eq("draft_id", existingDraft.draft_id)
          .select()
          .single();
        if (updateDraftError || !updatedDraft) {
          return mapSupabaseError(
            updateDraftError,
            "Failed to update chapter draft"
          );
        }
        draft = updatedDraft;
      } else {
        const { data: newDraft, error: newDraftError } = await (await supabase)
          .from("chapter_drafts")
          .insert(draftData)
          .select()
          .single();
        if (newDraftError || !newDraft) {
          return mapSupabaseError(
            newDraftError,
            "Failed to create chapter draft"
          );
        }
        draft = newDraft;
      }

      return {
        message: "Chapter update request submitted for review",
        payload: {
          data: {
            chapter_id: draft.draft_id, // Alias as chapter_id
            source_novel_id: draft.source_novel_id,
            title: draft.title,
            content: draft.content,
            word_count: draft.word_count,
            paragraph_count: draft.paragraph_count,
            created_at: draft.created_at,
            updated_at: draft.updated_at,
            is_published: false,
          },
          errors: [],
        },
        status: "success",
        status_code: 200,
      };
    }

    // 10. Update chapter directly if novel is unpublished and never approved
    const chapterUpdates = {
      title,
      content: validatedData.content,
      word_count: validatedData.word_count,
      paragraph_count: validatedData.paragraph_count,
      updated_at: new Date().toISOString(),
      ...(chapter.is_published ? { is_published: false } : {}),
    };

    const { data: updatedChapter, error: updateChapterError } = await (
      await supabase
    )
      .from("chapters")
      .update(chapterUpdates)
      .eq("chapter_id", chapterId)
      .select()
      .single();

    if (updateChapterError || !updatedChapter) {
      return mapSupabaseError(updateChapterError, "Failed to update chapter");
    }

    const wordDifference = validatedData.word_count - chapter.word_count;
    const novelUpdates = {
      total_words: novel.total_words + wordDifference,
      last_updated: new Date().toISOString(),
    };

    const { error: novelUpdateError } = await (await supabase)
      .from("novels")
      .update(novelUpdates)
      .eq("novel_id", novelId);
    if (novelUpdateError) {
      return mapSupabaseError(novelUpdateError, "Failed to update novel");
    }

    return {
      message: "Chapter updated successfully",
      payload: {
        data: {
          chapter_id: updatedChapter.chapter_id,
          source_novel_id: updatedChapter.source_novel_id,
          title: updatedChapter.title,
          content: updatedChapter.content,
          word_count: updatedChapter.word_count,
          paragraph_count: updatedChapter.paragraph_count,
          created_at: updatedChapter.created_at,
          updated_at: updatedChapter.updated_at,
          is_published: updatedChapter.is_published,
        },
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update chapter");
  }
};
export const deleteChapter = async (
  ck: CookiesInstance,
  novelId: number,
  chapterId: number, // Can be draft_id or source_chapter_id
  session: Session
): Promise<APIResponse<null>> => {
  try {
    const supabase = createClientWitoutCookies(ck);
    const mod = newNovelModules();

    // 1. Fetch novel data
    const { data: novel, error: novelError } = await (await supabase)
      .from("novels")
      .select("*")
      .eq("novel_id", novelId)
      .single();
    if (novelError || !novel) {
      return mapSupabaseError(novelError, "Novel not found");
    }

    // 2. Validate ownership or team membership
    if (novel.is_collaborative && novel.source_team_id) {
      const { data: member, error: memberError } = await (await supabase)
        .from("team_members")
        .select("role")
        .eq("source_team_id", novel.source_team_id)
        .eq("source_user_id", session.user.user_id)
        .single();
      if (!member || !["writer", "editor"].includes(member.role)) {
        return {
          message: "Only writer or editor can delete chapters",
          payload: {
            data: null,
            errors: [
              {
                message: "Only writer or editor can delete chapters",
                field: "role",
              },
            ],
          },
          status: "error",
          status_code: 403,
        };
      }
    } else if (novel.source_creator_id !== session.user.user_id) {
      return {
        message: "User is not the novel creator",
        payload: {
          data: null,
          errors: [
            {
              message: "User is not the novel creator",
              field: "source_creator_id",
            },
          ],
        },
        status: "error",
        status_code: 403,
      };
    }

    // 3. Check if chapterId is a draft_id
    const { data: draft, error: draftError } = await (await supabase)
      .from("chapter_drafts")
      .select("*")
      .eq("draft_id", chapterId)
      .eq("source_novel_id", novelId)
      .eq("is_active", true)
      .eq("status", "pending")
      .in("action_type", ["create", "update", "delete"])
      .single();

    // 4. Handle draft deletion for create or update drafts
    if (draft) {
      if (draft.action_type === "create") {
        // For create drafts, delete or mark as inactive
        const { error: deleteDraftError } = await (await supabase)
          .from("chapter_drafts")
          .update({ is_active: false, updated_at: new Date().toISOString() })
          .eq("draft_id", chapterId);
        if (deleteDraftError) {
          return mapSupabaseError(
            deleteDraftError,
            "Failed to delete create draft"
          );
        }
        return {
          message: "Create draft deleted successfully",
          payload: { data: null, errors: [] },
          status: "success",
          status_code: 200,
        };
      } else if (draft.action_type === "update") {
        // Convert update draft to delete draft
        const draftData = {
          source_chapter_id: draft.source_chapter_id,
          source_novel_id: novelId,
          created_by_id: session.user.user_id,
          action_type: "delete",
          original_data: draft.original_data,
          status: "pending",
          is_active: true,
          updated_at: new Date().toISOString(),
        };

        const { data: updatedDraft, error: updateDraftError } = await (
          await supabase
        )
          .from("chapter_drafts")
          .update(draftData)
          .eq("draft_id", draft.draft_id)
          .select()
          .single();
        if (updateDraftError || !updatedDraft) {
          return mapSupabaseError(
            updateDraftError,
            "Failed to update chapter draft to delete"
          );
        }
        return {
          message: "Chapter deletion request submitted for review",
          payload: { data: null, errors: [] },
          status: "success",
          status_code: 200,
        };
      } else {
        // Already a delete draft, no action needed
        return {
          message: "Deletion request already exists",
          payload: { data: null, errors: [] },
          status: "success",
          status_code: 200,
        };
      }
    }

    // 5. If not a draft, check if chapterId is a valid source_chapter_id
    const { data: chapter, error: chapterError } =
      await mod.findChapterByIDAndNovelID(novelId, chapterId, supabase);
    if (chapterError || !chapter) {
      return mapSupabaseError(chapterError, "Chapter not found");
    }

    // 6. Check publish and approval status
    const { data: isNeverApproved, error: rpcError } = await (
      await supabase
    ).rpc("is_novel_never_approved", { novel_id: novel.novel_id });
    if (rpcError) {
      return mapSupabaseError(
        rpcError,
        "Failed to check novel approval status"
      );
    }

    // 7. For published or approved novels, create/update delete draft
    if (novel.is_published_to_app || !isNeverApproved) {
      const { data: existingDeleteDraft, error: existingDraftError } = await (
        await supabase
      )
        .from("chapter_drafts")
        .select("*")
        .eq("source_chapter_id", chapterId)
        .eq("source_novel_id", novelId)
        .eq("is_active", true)
        .eq("status", "pending")
        .eq("action_type", "delete")
        .single();

      if (existingDraftError && existingDraftError.code !== "PGRST116") {
        return mapSupabaseError(
          existingDraftError,
          "Failed to check existing drafts"
        );
      }

      const draftData = {
        source_chapter_id: chapterId,
        source_novel_id: novelId,
        created_by_id: session.user.user_id,
        action_type: "delete",
        original_data: {
          title: chapter.title,
          content: chapter.content,
          word_count: chapter.word_count,
          paragraph_count: chapter.paragraph_count,
        },
        status: "pending",
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      let draft;
      if (existingDeleteDraft) {
        const { data: updatedDraft, error: updateDraftError } = await (
          await supabase
        )
          .from("chapter_drafts")
          .update(draftData)
          .eq("draft_id", existingDeleteDraft.draft_id)
          .select()
          .single();
        if (updateDraftError || !updatedDraft) {
          return mapSupabaseError(
            updateDraftError,
            "Failed to update chapter draft"
          );
        }
        draft = updatedDraft;
      } else {
        const { data: newDraft, error: newDraftError } = await (await supabase)
          .from("chapter_drafts")
          .insert(draftData)
          .select()
          .single();
        if (newDraftError || !newDraft) {
          return mapSupabaseError(
            newDraftError,
            "Failed to create chapter draft"
          );
        }
        draft = newDraft;
      }

      return {
        message: "Chapter deletion request submitted for review",
        payload: { data: null, errors: [] },
        status: "success",
        status_code: 200,
      };
    }

    // 8. Delete chapter for unpublished and never-approved novels
    const { error: deleteChapterError } = await (await supabase)
      .from("chapters")
      .delete()
      .eq("chapter_id", chapterId);
    if (deleteChapterError) {
      return mapSupabaseError(deleteChapterError, "Failed to delete chapter");
    }

    // 9. Update novel's total_chapters and total_words
    const novelUpdates = {
      total_chapters: novel.total_chapters - 1,
      total_words: novel.total_words - chapter.word_count,
      last_updated: new Date().toISOString(),
    };
    const { error: novelUpdateError } = await (await supabase)
      .from("novels")
      .update(novelUpdates)
      .eq("novel_id", novelId);
    if (novelUpdateError) {
      return mapSupabaseError(novelUpdateError, "Failed to update novel");
    }

    return {
      message: "Chapter deleted successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to delete chapter");
  }
};
