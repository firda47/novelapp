import EditorOverviewGuide from "@/src/components/place-holder/WorkspaceOverview";
import ParagraphSkeleton from "@/src/components/skeleton/ParagraphSkeleton";
import ChapterContent from "@/src/components/workspace/ChapterContent";

import { Suspense } from "react";

interface ChapterPageProps {
  params: Promise<{ novelId: string; chapterId: string }>;
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const payload = await params;
  const { novelId, chapterId } = payload;
  // console.log("RENDER ON CHAPTER APAGE");
  return (
    <Suspense fallback={<ParagraphSkeleton />}>
      <ChapterContent
        // initialData={initialData}
        novelId={novelId}
        chapterId={chapterId}
      />
    </Suspense>
  );
}
