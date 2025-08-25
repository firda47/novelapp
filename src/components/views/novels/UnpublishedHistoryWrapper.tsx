import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import {
  getGenres,
  getNovelDetail,
  getSubmissionHistory,
} from "@/src/lib/services/server/novel-service";
import NovelDetailPage from "./NovelDetail";
import { SubmissionHistoryList } from "../submission/SubmissionHistory";
import Constant from "@/src/constants";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import { toNumber } from "@/src/utils/converter";
import UnpublishHistoryTimeline from "./UnpublishedHistoryList";

export default async function UnpublishHistoryWrapper({
  params,
}: {
  params: Promise<{
    novelID: number;
  }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  if (
    !session?.accessToken ||
    session?.error === "Session expired, please log in again"
  )
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;

  if (!resolvedParams.novelID || isNaN(resolvedParams.novelID)) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  // const [resolvedNovel] = await Promise.all([
  //   getSubmissionHistory(Number(resolvedParams.novelID), session.accessToken!),
  // ]);

  const repo = newNovelRepository();

  const resp = await repo.getUnpublishHistory(cookies(), session, {
    novel_id: toNumber(resolvedParams.novelID),
    limit: 50,
  });

  if (
    resp.status_code !== 200 &&
    !resp.payload.data
    //&& resolvedGenres.status_code !== 200 &&
    // !resolvedGenres.payload.data
  ) {
    return (
      <ErrorComponent
        error={resp.payload.errors?.[0]?.message || resp.message}
        title="Failed to fetch novels"
      />
    );
  }
  return <UnpublishHistoryTimeline items={resp.payload?.data || []} />;
}
