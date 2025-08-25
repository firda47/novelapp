import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { SubmissionHistoryList } from "../submission/SubmissionHistory";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";

export default async function SubmissionHistoryWrapper({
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

  const resolvedNovel = await repo.getSubmissiomHistory(
    cookies(),
    Number(resolvedParams.novelID),
    session,
    {}
  );

  if (
    resolvedNovel.status_code !== 200 &&
    !resolvedNovel.payload.data
    //&& resolvedGenres.status_code !== 200 &&
    // !resolvedGenres.payload.data
  ) {
    return (
      <ErrorComponent
        error={
          resolvedNovel.payload.errors?.[0]?.message || resolvedNovel.message
          // ||resolvedGenres.payload.errors?.[0]?.message ||
          // resolvedGenres.message
        }
        title="Failed to fetch novels"
      />
    );
  }
  return (
    <SubmissionHistoryList
      histories={resolvedNovel.payload?.data || []}
      // histories={
      //   resolvedNovel.payload?.data || Constant.DUMMY_SUBMISSIONS_HISTORY
      // }
    />
  );
}
