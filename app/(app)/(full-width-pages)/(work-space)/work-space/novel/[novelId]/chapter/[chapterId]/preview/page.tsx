import ParagraphSkeleton from "@/src/components/skeleton/ParagraphSkeleton";
import PreviewContent from "@/src/components/workspace/PreviewContent";
import { Suspense } from "react";

interface PreviewPageProps {
  params: Promise<{ novelId: string; chapterId: string }>;
}
export default async function PreviewPage({ params }: PreviewPageProps) {
  const { novelId, chapterId } = await params;

  return (
    <Suspense fallback={<ParagraphSkeleton />}>
      <PreviewContent novelId={novelId} chapterId={chapterId} />
    </Suspense>
  );
}
