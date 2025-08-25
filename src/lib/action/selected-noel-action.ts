"use server";
import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
import { newSelectedNovelRepository } from "../repository/selected-novel-repository";
import {
  AddSelectedNovelRequest,
  SelectedNovelResponse,
  BulkAddSelectedNovelRequest,
  UpdateSelectedNovelRequest,
  GetSelectedNovelsRequest,
  GroupedSelectedNovelsResponse,
} from "../validations/selected-novel-validation";
import { cookies } from "next/headers";

export async function addSelectedNovelAction(
  data: AddSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse | null>> {
  const repo = newSelectedNovelRepository();
  return repo.addSelectedNovel(cookies(), data, session);
}

export async function bulkAddSelectedNovelsAction(
  data: BulkAddSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse[] | null>> {
  const repo = newSelectedNovelRepository();
  return repo.bulkAddSelectedNovels(cookies(), data, session);
}

export async function updateSelectedNovelAction(
  id: number,
  data: UpdateSelectedNovelRequest,
  session: Session
): Promise<APIResponse<SelectedNovelResponse | null>> {
  const repo = newSelectedNovelRepository();
  return repo.updateSelectedNovel(cookies(), id, data, session);
}

export async function deleteSelectedNovelAction(
  id: number,
  session: Session
): Promise<APIResponse<null>> {
  const repo = newSelectedNovelRepository();
  return repo.deleteSelectedNovel(cookies(), id, session);
}

export async function getSelectedNovelsAction(
  params: GetSelectedNovelsRequest,
  session: Session
): Promise<APIResponse<GroupedSelectedNovelsResponse | null>> {
  const repo = newSelectedNovelRepository();
  return repo.getSelectedNovels(cookies(), params, session);
}
