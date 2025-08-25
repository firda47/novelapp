import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
import { SelectedNovelRepository } from "../interface/selected-novel-interface";
import {
  addSelectedNovel,
  bulkAddSelectedNovels,
  updateSelectedNovel,
  deleteSelectedNovel,
  getSelectedNovels,
} from "../services/server/selected-novel-service";
import {
  AddSelectedNovelRequest,
  SelectedNovelResponse,
  BulkAddSelectedNovelRequest,
  UpdateSelectedNovelRequest,
  GetSelectedNovelsRequest,
  GroupedSelectedNovelsResponse,
} from "../validations/selected-novel-validation";
import { MODE } from "../config/config";

export class SelectedNovelRepositoryImpl implements SelectedNovelRepository {
  async addSelectedNovel(
    cookies: CookiesInstance,
    data: AddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>> {
    return addSelectedNovel(cookies, data, session);
  }

  async bulkAddSelectedNovels(
    cookies: CookiesInstance,
    data: BulkAddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse[] | null>> {
    return bulkAddSelectedNovels(cookies, data, session);
  }

  async updateSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    data: UpdateSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>> {
    return updateSelectedNovel(cookies, id, data, session);
  }

  async deleteSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return deleteSelectedNovel(cookies, id, session);
  }

  async getSelectedNovels(
    cookies: CookiesInstance,
    params: GetSelectedNovelsRequest,
    session: Session
  ): Promise<APIResponse<GroupedSelectedNovelsResponse | null>> {
    return getSelectedNovels(cookies, params, session);
  }
}
export class SelectedNovelRepositoryImplRest
  implements SelectedNovelRepository
{
  addSelectedNovel(
    cookies: CookiesInstance,
    data: AddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>> {
    throw new Error("Method not implemented.");
  }
  bulkAddSelectedNovels(
    cookies: CookiesInstance,
    data: BulkAddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse[] | null>> {
    throw new Error("Method not implemented.");
  }
  updateSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    data: UpdateSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>> {
    throw new Error("Method not implemented.");
  }
  deleteSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    throw new Error("Method not implemented.");
  }
  getSelectedNovels(
    cookies: CookiesInstance,
    params: GetSelectedNovelsRequest,
    session: Session
  ): Promise<APIResponse<GroupedSelectedNovelsResponse | null>> {
    throw new Error("Method not implemented.");
  }
}

export function newSelectedNovelRepository(): SelectedNovelRepository {
  if (MODE !== "supabase") return new SelectedNovelRepositoryImplRest();
  return new SelectedNovelRepositoryImpl();
}
