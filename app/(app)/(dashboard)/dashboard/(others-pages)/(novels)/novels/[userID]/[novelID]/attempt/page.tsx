import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import AlertSkeleton from "@/src/components/skeleton/AlertSkeleton";
import NovelDetailSkeleton from "@/src/components/skeleton/NovelDetailPageSkeleton";
import { SubmissionHistorySkeleton } from "@/src/components/skeleton/SubmissionHistorySkeleton";
import HistoryDetailView from "@/src/components/views/novels/SubmissionHistoryWrapper";
import { SummarySubmissionChanges } from "@/src/components/views/novels/SummaryChanges";
import NovelDetailView from "@/src/components/views/novels/novel-detail";
import { getLastSubmissionAndDraftsAction } from "@/src/lib/action/novel-action";
import { getServerSession } from "next-auth";

import { Suspense } from "react";

export default async function NovelDetailPage({
  params,
}: {
  params: Promise<{ novelID: number }>;
}) {
  return (
    <div>
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-6xl space-y-3">
          <Suspense fallback={<AlertSkeleton />}>
            <SuspendedSummaryChanges params={params} />
          </Suspense>
          <Suspense fallback={<NovelDetailSkeleton />}>
            <NovelDetailView params={params} />
          </Suspense>
          <Suspense fallback={<SubmissionHistorySkeleton />}>
            <HistoryDetailView params={params} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function SuspendedSummaryChanges({
  params,
}: {
  params: Promise<{ novelID: number }>;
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

  const resp = await getLastSubmissionAndDraftsAction(
    resolvedParams.novelID,
    session
  );
  // console.log("🚀 ~ resp:", resp.payload.errors);

  if (!resp.payload.data) return null;
  const novelChanges = resp.payload.data.summary_changes.novel_changes;
  const chapterChanges = resp.payload.data.summary_changes.chapter_changes;
  // console.log("🚀 ~ novelChanges:", novelChanges);
  // console.log("🚀 ~ chapterChanges:", chapterChanges);
  const isNovelChangeEmpty =
    !novelChanges ||
    Object.keys(novelChanges).length === 0 ||
    // @ts-ignore
    novelChanges === "{}";

  const isChapterCountEmpty =
    !chapterChanges?.counts ||
    Object.values(chapterChanges.counts).every((val) => val === 0);

  const isDraftsEmpty =
    !chapterChanges?.drafts || chapterChanges.drafts.length === 0;

  const isSummaryChangeEmpty =
    isNovelChangeEmpty && isChapterCountEmpty && isDraftsEmpty;

  if (isSummaryChangeEmpty) return null;

  return (
    <SummarySubmissionChanges
      summaryChanges={{
        submission: resp.payload.data.submission,
        summary_changes: {
          chapter_changes: chapterChanges ?? {},
          novel_changes: novelChanges ?? {},
        },
      }}
    ></SummarySubmissionChanges>
  );
}
