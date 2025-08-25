import { NovelSubmissionCardSkeleton } from "@/src/components/skeleton/NovelSubmissionCardSkeleton";
import SubmissionView from "@/src/components/views/submission/SubmissionView";
import { Suspense } from "react";

export default async function SubmissionPage({
  params,
}: {
  params: Promise<{
    submission_status: "in_revision" | "approved" | "rejected" | "none";
  }>;
}) {
  return (
    <div className="flex flex-col my-4 lg:space-y-4 space-y-2 ">
      <Suspense fallback={<NovelSubmissionCardSkeleton />}>
        <SubmissionView params={params} />
      </Suspense>
    </div>
  );
}
