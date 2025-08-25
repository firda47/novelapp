export function SummaryServersPageSkeleton() {
  return (
    <div className="mt-6 space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-8 bg-gray-200 rounded-full dark:bg-gray-700 w-48"></div>
        <div className="h-8 w-8 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
      </div>

      {/* Overview Cards Skeleton */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-xl dark:bg-gray-700"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-24"></div>
                <div className="h-6 bg-gray-300 rounded-full dark:bg-gray-600 w-16"></div>
              </div>
            </div>
            <div className="mt-4">
              <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-32"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bucket List Skeleton */}
      <div className="space-y-6">
        {[1, 2].map((bucket) => (
          <div
            key={bucket}
            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-xl dark:bg-gray-700"></div>
                <div className="space-y-2">
                  <div className="h-5 bg-gray-300 rounded-full dark:bg-gray-600 w-32"></div>
                  <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-24"></div>
                </div>
              </div>
              <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-16"></div>
            </div>

            {/* Bucket Details Skeleton */}
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Stats Card Skeleton */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                  <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
                  <div className="space-y-3">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="flex justify-between">
                        <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-16"></div>
                        <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-20"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Type Distribution Skeleton */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                  <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
                  <div className="h-[200px] bg-gray-100 rounded-lg dark:bg-gray-800"></div>
                </div>
              </div>

              {/* Storage Usage Skeleton */}
              <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
                <div className="h-[300px] bg-gray-100 rounded-lg dark:bg-gray-800"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StorageOverviewSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 animate-pulse">
      {["Total Storage", "Total Files", "Buckets"].map((title) => (
        <div
          key={title}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-xl dark:bg-gray-700"></div>
            <div>
              <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-24"></div>
              <div className="h-6 bg-gray-300 rounded-full dark:bg-gray-600 w-20 mt-2"></div>
            </div>
          </div>
          <div className="mt-4">
            <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-32"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SummaryBucketSkeleton() {
  return (
    <div className="mt-6 space-y-6 animate-pulse">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Stats Card Skeleton */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex justify-between">
                <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-16"></div>
                <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-20"></div>
              </div>
            ))}
          </div>
        </div>

        {/* File Type Distribution Skeleton */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
          <div className="h-[200px] bg-gray-100 rounded-lg dark:bg-gray-800"></div>
        </div>
      </div>

      {/* Storage Usage Skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
        <div className="h-[300px] bg-gray-100 rounded-lg dark:bg-gray-800"></div>
      </div>
    </div>
  );
}

export function SummaryBucketListSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {[1, 2].map((bucket) => (
        <div
          key={bucket}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-xl dark:bg-gray-700"></div>
              <div className="space-y-2">
                <div className="h-5 bg-gray-300 rounded-full dark:bg-gray-600 w-32"></div>
                <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-24"></div>
              </div>
            </div>
            <div className="h-6 bg-gray-200 rounded-full dark:bg-gray-700 w-16"></div>
          </div>

          <SummaryBucketSkeleton />
        </div>
      ))}
    </div>
  );
}

export function StorageSummaryPageSkeleton() {
  return <SummaryServersPageSkeleton />;
}
