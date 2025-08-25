import { CookiesInstance } from "@/src/types";
import { APIResponse } from "@/src/types/api";
import { Session } from "next-auth";
import {
  AddSelectedNovelRequest,
  SelectedNovelResponse,
  BulkAddSelectedNovelRequest,
  UpdateSelectedNovelRequest,
  GetSelectedNovelsRequest,
  GroupedSelectedNovelsResponse,
} from "../validations/selected-novel-validation";

export interface SelectedNovelRepository {
  addSelectedNovel(
    cookies: CookiesInstance,
    data: AddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>>;

  bulkAddSelectedNovels(
    cookies: CookiesInstance,
    data: BulkAddSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse[] | null>>;

  updateSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    data: UpdateSelectedNovelRequest,
    session: Session
  ): Promise<APIResponse<SelectedNovelResponse | null>>;

  deleteSelectedNovel(
    cookies: CookiesInstance,
    id: number,
    session: Session
  ): Promise<APIResponse<null>>;

  getSelectedNovels(
    cookies: CookiesInstance,
    params: GetSelectedNovelsRequest,
    session: Session
  ): Promise<APIResponse<GroupedSelectedNovelsResponse | null>>;
}
