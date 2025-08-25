import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import NovelDetailPage from "./NovelDetail";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import Constant from "@/src/constants";
import { MODE } from "@/src/lib/config/config";
import { toNumber } from "@/src/utils/converter";
import { Fragment } from "react";

export default async function NovelDetailView({
  params,
}: {
  params: Promise<{
    novelID: number;
  }>;
}) {
  const isSupabaseAction = MODE === "supabase";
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

  const repo = newNovelRepository();
  const [
    resolvedNovel,
    resolvedGenres,
    resolvedMainGenres,
    resolvedUnpublishedHistory,
  ] = await Promise.all([
    repo.getNovelDetail(cookies(), resolvedParams.novelID, true, session),
    repo.getGenres(cookies(), { page: 1, limit: 100 }, session),
    repo.getMainGenres(cookies()),
    repo.getUnpublishHistory(cookies(), session, {
      novel_id: toNumber(resolvedParams.novelID),
      limit: 20,
    }),
  ]);

  if (
    resolvedNovel.status_code !== 200 &&
    !resolvedNovel.payload.data &&
    resolvedGenres.status_code !== 200 &&
    !resolvedGenres.payload.data
  ) {
    return (
      <ErrorComponent
        error={
          resolvedNovel.payload.errors?.[0]?.message ||
          resolvedNovel.message ||
          resolvedGenres.payload.errors?.[0]?.message ||
          resolvedGenres.message
        }
        title="Failed to fetch novels"
      />
    );
  }
  // console.log("CHAPTERSSS", resolvedNovel.payload.data?.chapters);
  return (
    <Fragment>
      <NovelDetailPage
        resolvedGenres={resolvedGenres.payload.data ?? []}
        session={session}
        payload={resolvedNovel.payload.data ?? Constant.NOVEL_DETAIL_ERROR}
        isSupabaseAction={isSupabaseAction}
        resolvedUnpublishedHistory={
          resolvedUnpublishedHistory.payload.data ?? []
        }
        resolvedMainGenres={resolvedMainGenres.payload.data ?? []}
      />
    </Fragment>

    // <div>Error</div>
  );
}
