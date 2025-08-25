import { Suspense } from "react";
import { getServerSession } from "next-auth";
import BucketPageServerWrapper from "@/src/components/views/storage/BucketPageServerWrapper";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import ListFolderSkeleton from "@/src/components/skeleton/ListFolderSkeleton";

export default async function BucketPage({
  params,
}: {
  params: Promise<{ bucket: string }>;
}) {
  return (
    <DefaultPageLayout
      pageTitle={`List of Bucket Items`}
      title={`Preview All of Bucket Items`}
      description="View, upload, and manage files in this bucket."
      className="max-w-[630px]"
    >
      <Suspense
        fallback={
          <div className="flex flex-col   space-y-2">
            {Array(5)
              .fill(null)
              .map((_, index) => (
                <ListFolderSkeleton key={index} />
              ))}
          </div>
        }
      >
        <BucketPageServerWrapper params={params} />
      </Suspense>
    </DefaultPageLayout>
  );
}
