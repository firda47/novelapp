import { Suspense } from "react";
import { getServerSession } from "next-auth";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import StorageServerWrapper from "@/src/components/views/storage/StorageServerWrapper";
import ListFolderSkeleton from "@/src/components/skeleton/ListFolderSkeleton";

export default async function StoragePage() {
  return (
    <DefaultPageLayout
      pageTitle="Storage Buckets"
      title="Storage Buckets"
      description="View and manage Fiksi Plus Storage Bucket"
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
        <StorageServerWrapper />
      </Suspense>
    </DefaultPageLayout>
  );
}
