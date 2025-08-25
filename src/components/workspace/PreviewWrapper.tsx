import { getChapters } from "@/src/lib/services/server/novel-service";
import ErrorComponent from "../atoms/ErrorComponent";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import PreviewWorkspaceWrapper from "./PreviewWorkspaceWrapper";
import {
  mapChapterToWorkspace,
  SubmissionResponse,
} from "@/src/lib/dtos/novel-dto";
import ContentFilter from "./ReaderFilter";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import { newNovelModules } from "@/src/lib/config/supabase/modules/novels_module";

export default async function PreviewChapterWrapper({
  params,
  searchParams,
}: {
  params: Promise<{
    novelID: number;
  }>;
  searchParams: Promise<{
    submission_ref: "in_review";
  }>;
}) {
  const cook = cookies();
  const repo = newNovelRepository();
  const [resolvedParams, session, resolvedSearchParams] = await Promise.all([
    params,
    getServerSession(authOptions),
    searchParams,
  ]);

  if (!resolvedParams.novelID || !session?.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  let submissionRef: SubmissionResponse | null = null;
  if (
    resolvedSearchParams ||
    (resolvedSearchParams && resolvedSearchParams === "in_review")
  ) {
    const resp = await repo.getLastSubmission(
      Number(resolvedParams.novelID),
      cook
    );

    if (resp.payload?.data) {
      submissionRef = resp.payload.data;
    }
  }

  const response = await repo.getChapters(
    cook,
    Number(resolvedParams.novelID),
    {
      page: 1,
      limit: 100,
    },
    session
  );
  // const mock = await roundus();
  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response?.message}
      />
    );
  }

  const orderedSubmission: number[] | undefined = submissionRef?.chapter_order;
  const payload = (response.payload.data || []).map((x) =>
    mapChapterToWorkspace(x, resolvedParams.novelID)
  );

  // Cek apakah orderedSubmission terdefinisi dan memiliki elemen
  if (orderedSubmission && orderedSubmission.length > 0) {
    // Buat objek untuk memetakan chapter id ke index dalam orderedSubmission
    const orderMap = new Map(orderedSubmission.map((id, index) => [id, index]));

    // Lakukan sort pada payload berdasarkan urutan dari orderedSubmission
    payload.sort((a, b) => {
      const orderA = orderMap.get(a.id); // Ganti 'chapterId' dengan properti yang sesuai
      const orderB = orderMap.get(b.id); // Ganti 'chapterId' dengan properti yang sesuai

      // Jika order tidak ditemukan, anggap sebagai urutan terakhir
      return (
        (orderA !== undefined ? orderA : Infinity) -
        (orderB !== undefined ? orderB : Infinity)
      );
    });
  }

  return (
    <>
      <div className="flex-1 min-w-0">
        <div className="border border-gray-200 bg-white rounded-lg shadow-md dark:border-gray-700 dark:bg-gray-800 p-6 h-full">
          <PreviewWorkspaceWrapper chapters={payload} />
        </div>
      </div>

      <div className="lg:w-96 lg:sticky lg:top-20 lg:h-[calc(100vh-120px)] lg:overflow-y-auto">
        <ContentFilter
          chapters={payload}
          role={session.user.role !== "user" ? "admin" : "user"}
        />
      </div>
    </>
  );
}
