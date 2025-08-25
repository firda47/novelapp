import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function NovelPreferenceSkeleton() {
  return (
    <div className="flex flex-col h-full dark:bg-gray-900">
      {/* Header Skeleton */}
      <header className="p-4 border-b dark:border-gray-700">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Skeleton className="size-8 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            <Skeleton className="h-10 w-24 rounded-md" />
            <Skeleton className="h-10 w-24 rounded-md" />
            <Skeleton className="h-10 w-32 rounded-md" />
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        {/* Left Panel Skeleton - Novel Lists */}
        <div className="w-full lg:w-1/2 flex flex-col border-b lg:border-b-0 lg:border-r dark:border-gray-700">
          {/* Tabs Skeleton */}
          <div className="flex p-1 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <Skeleton className="h-10 flex-1 rounded-md" />
            <Skeleton className="h-10 flex-1 rounded-md" />
            <Skeleton className="h-10 flex-1 rounded-md" />
          </div>
          {/* Novel Grid Skeleton */}
          <div className="flex-1 overflow-hidden">
            <div className="h-full p-4 overflow-y-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {[...Array(10)].map((_, i) => (
                  <NovelCardSkeleton key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel Skeleton - Novel Details */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <NovelDetailsSkeleton />
        </div>
      </div>
    </div>
  );
}

// Sub-components untuk Skeleton
function NovelCardSkeleton() {
  return (
    <div className="relative rounded-lg overflow-hidden">
      <Skeleton className="w-full aspect-[3/4] rounded-lg" />
    </div>
  );
}

function NovelDetailsSkeleton() {
  return (
    <>
      <div className="p-4 border-b dark:border-gray-700">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-5 w-24" />
          </div>
          <Skeleton className="size-8 rounded-full" />
        </div>
        <Skeleton className="h-6 w-20 mt-2" />
      </div>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-32 flex-shrink-0">
            <Skeleton className="w-full aspect-[3/4] rounded-lg" />
          </div>
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-32" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-20" />
            </div>
          </div>
        </div>

        <Separator className="dark:bg-gray-700" />

        <div className="space-y-2">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[90%]" />
          <Skeleton className="h-4 w-[80%]" />
        </div>

        <Separator className="dark:bg-gray-700" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>

        <Separator className="dark:bg-gray-700" />

        <div className="space-y-2">
          <Skeleton className="h-5 w-24" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCardSkeleton() {
  return (
    <div className="p-4 rounded-lg border dark:bg-gray-800 dark:border-gray-700">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-16" />
      </div>
    </div>
  );
}
