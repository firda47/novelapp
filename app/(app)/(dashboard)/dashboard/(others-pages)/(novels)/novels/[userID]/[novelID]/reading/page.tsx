import HeaderWithBackButton from "@/src/components/atoms/HeaderWithBackButton";
import PreviewChapterSkeleton from "@/src/components/skeleton/PreviewChapterSkeleton";
import PreviewChapterWrapper from "@/src/components/workspace/PreviewWrapper";
import { Suspense } from "react";

export default async function PreviewPage({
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
  return (
    <div className="h-full w-full gap-6">
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* Main Content Area - Scrollable */}
        <Suspense fallback={<PreviewChapterSkeleton />}>
          <PreviewChapterWrapper params={params} searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
