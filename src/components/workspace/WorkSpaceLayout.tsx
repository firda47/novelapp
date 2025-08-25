"use server";
import Backdrop from "@/src/layout/Backdrop";
import WorkSpaceDynamicSidebar from "@/src/layout/WorkspaceSidebarDynamic";
import { ChapterProvider } from "@/src/context/ChapterContext";
import { ClientLayoutWrapper } from "./ClientWorkSpaceLayout";
import { getChapters } from "@/src/lib/services/server/novel-service";
import ErrorComponent from "../atoms/ErrorComponent";

import { mapChapterToWorkspace } from "@/src/lib/dtos/novel-dto";
import { signIn } from "next-auth/react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import roundus from "@/src/utils/sleep";
import { notFound } from "next/navigation";

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{
    novelId: string;
    chapterId: string;
  }>;
}) {
  const session = await getServerSession(authOptions);
  // Await params dan searchParams
  const [resolvedParams] = await Promise.all([params]);
  const { novelId, chapterId } = resolvedParams;
  const novelIdNumber = Number(novelId);
  if (isNaN(novelIdNumber)) {
    return notFound();
  }

  if (
    !session?.accessToken ||
    session?.error === "Session expired, please log in again"
  ) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  const repo = newNovelRepository();
  const response = await repo.getChapters(
    cookies(),
    novelIdNumber,
    {
      page: 1,
      limit: 100,
    },
    session
  );
  // console.log(
  //   "🚀 ~ response:",
  //   response.payload.data?.map((item) => {
  //     const { content, ...other } = item;
  //     return {
  //       ...other,
  //     };
  //   })
  // );

  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  const payload = (response.payload.data || []).map((x) => {
    return mapChapterToWorkspace(x, novelIdNumber);
  });
  // console.log("🚀 ~ payload:", payload);

  return (
    <>
      {/* <LoadingProvider> */}
      <ChapterProvider
        session={session}
        initialChapters={payload}
        novelId={novelIdNumber}
      >
        <WorkSpaceDynamicSidebar novelId={novelIdNumber} />
        <Backdrop />
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </ChapterProvider>
      {/* </LoadingProvider> */}
    </>
  );
}
