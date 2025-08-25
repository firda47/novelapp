"use server";

import { cookies } from "next/headers";
import { APIResponse } from "@/src/types/api";
import {
  ChapterResponse,
  CreateChapterRequest,
  PublishedRequestType,
  ReSubmitNovelRequest,
  ReviewSubmissionRequest,
  SearchNovelRequest,
  SubmitNovelRequest,
  UnpublishNovelResponse,
  UpdateChapterRequest,
  UpdateNovelRequest,
} from "../dtos/novel-dto";
import { newNovelRepository } from "../repository/novel-repository";
import { Session } from "next-auth";
export async function getLastSubmissionAndDraftsAction(
  novel_id: number,
  session: Session
) {
  const repo = newNovelRepository();
  return repo.getLastSubmissionAndDrafts(cookies(), session, novel_id);
}
export async function updateChapterNovelAction(
  novel_id: number,
  chapter_id: number,
  data: UpdateChapterRequest,
  session: Session
): Promise<APIResponse<ChapterResponse | null>> {
  const repo = newNovelRepository();
  return await repo.updateChapter(
    cookies(),
    novel_id,
    chapter_id,
    data,
    session
  );
}

export async function createChapterNovelAction(
  novel_id: number,
  data: CreateChapterRequest,
  session: Session
): Promise<APIResponse<ChapterResponse | null>> {
  const repo = newNovelRepository();
  return await repo.createChapter(cookies(), novel_id, data, session);
}

export async function deleteChapterNovelAction(
  novel_id: number,
  chapter_id: number,
  session: Session
): Promise<APIResponse<null>> {
  const repo = newNovelRepository();
  return await repo.deleteChapter(cookies(), novel_id, chapter_id, session);
}

export async function deleteNovelAction(novel_id: number, session: Session) {
  const repo = newNovelRepository();
  return await repo.deleteNovel(cookies(), novel_id, session);
}
export async function submitNovelAction(
  novel_id: number,
  data: SubmitNovelRequest,
  session: Session
) {
  const repo = newNovelRepository();
  return await repo.submitNovel(cookies(), novel_id, data, session);
}

export async function reSubmitNovelAction(
  novel_id: number,
  data: ReSubmitNovelRequest,
  session: Session
) {
  const repo = newNovelRepository();
  return await repo.reSubmitNovel(cookies(), novel_id, data, session);
}

export async function reviewSubmissionAction(
  novel_id: number,
  data: ReviewSubmissionRequest,
  session: Session
) {
  const repo = newNovelRepository();
  return await repo.reviewSubmission(cookies(), novel_id, data, session);
}

export async function updateNovelAction(
  novel_id: number,
  data: UpdateNovelRequest,
  session: Session
) {
  const repo = newNovelRepository();
  return await repo.updateNovel(cookies(), novel_id, data, session);
}

export async function unpublishNovelAction(
  payload: PublishedRequestType,
  session: Session
): Promise<APIResponse<UnpublishNovelResponse | null>> {
  const repo = newNovelRepository();

  if (payload.action === "unpublish") {
    if (payload.type === "novel") {
      return await repo.unpublishNovel(
        cookies(),
        payload.novel_id,
        { reason: payload.reason },
        session
      );
    } else if (payload.type === "chapters") {
      if (
        !payload.unpublish_chapters ||
        payload.unpublish_chapters.length === 0
      ) {
        return {
          message: "Chapter IDs are required for chapter unpublish",
          payload: {
            data: null,
            errors: [
              { message: "Missing chapter IDs", field: "unpublish_chapters" },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }
      return await repo.unpublishChapters(
        cookies(),
        payload.novel_id,
        {
          reason: payload.reason,
          unpublish_chapters: payload.unpublish_chapters,
        },
        session
      );
    }
  } else if (payload.action === "republish") {
    if (payload.type === "novel") {
      return await repo.republishNovel(
        cookies(),
        payload.novel_id,
        { reason: payload.reason },
        session
      );
    } else if (payload.type === "chapters") {
      if (
        !payload.unpublish_chapters ||
        payload.unpublish_chapters.length === 0
      ) {
        // console.log(
        //   "🚀 ~ payload.unpublish_chapters:",
        //   payload.unpublish_chapters
        // );
        return {
          message: "Chapter IDs are required for chapter republish",
          payload: {
            data: null,
            errors: [
              { message: "Missing chapter IDs", field: "unpublish_chapters" },
            ],
          },
          status: "error",
          status_code: 400,
        };
      }
      return await repo.republishChapters(
        cookies(),
        payload.novel_id,
        {
          reason: payload.reason,
          unpublish_chapters: payload.unpublish_chapters,
        },
        session
      );
    }
  }

  return {
    message: "Invalid action or type",
    payload: {
      data: null,
      errors: [{ message: "Invalid action or type", field: "action" }],
    },
    status: "error",
    status_code: 400,
  };
}
export async function searchNovelAction(
  params: SearchNovelRequest,
  session: Session
) {
  const repo = newNovelRepository();

  return await repo.searchNovels(cookies(), params, session, "no-cache", [
    "search-novels",
  ]);
}
