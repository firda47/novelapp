import ListSkeleton from "./ListSkeleton";
import { Skeleton } from "./Skeleton";

export function WritingPortfolioSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Section Skeleton */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Skeleton className="h-8 w-64 bg-gray-200 dark:bg-gray-700" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-700" />
            <Skeleton className="h-4 w-32 bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full" />
          <Skeleton className="h-8 w-32 bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {["Total Coins", "Novels Published", "Transactions"].map((title) => (
          <div
            key={title}
            className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg bg-gray-200 dark:bg-gray-700" />
                <div>
                  <Skeleton className="h-4 w-28 bg-gray-200 dark:bg-gray-700 mb-2" />
                  <Skeleton className="h-6 w-20 bg-gray-300 dark:bg-gray-600" />
                </div>
              </div>
              <Skeleton className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Chart Skeleton (2/3 width) */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <Skeleton className="h-6 w-56 bg-gray-200 dark:bg-gray-700 mb-4" />
            <div className="h-[350px]">
              {/* Simulated chart with axis */}
              <div className="h-full flex flex-col">
                <div className="flex-1 flex items-end space-x-2 px-4 pb-4">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-t"
                      style={{ height: `${Math.random() * 80 + 20}%` }}
                    ></div>
                  ))}
                </div>
                <div className="h-8 flex justify-between items-center px-4 border-t border-gray-200 dark:border-gray-700">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="h-3 w-10 bg-gray-200 dark:bg-gray-700 rounded-full"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Skeleton (1/3 width) */}
        <div className="space-y-6">
          {/* Top Performers Skeleton */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700 mb-4" />
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Skeleton className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-700" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32 bg-gray-200 dark:bg-gray-700" />
                    <Skeleton className="h-3 w-20 bg-gray-200 dark:bg-gray-700" />
                  </div>
                  <Skeleton className="h-4 w-12 bg-gray-200 dark:bg-gray-700" />
                </div>
              ))}
            </div>
          </div>

          {/* Engagement Metrics Skeleton */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700 mb-4" />
            <div className="grid grid-cols-2 gap-4">
              {["Readers", "Comments", "Likes", "Shares"].map((metric) => (
                <div key={metric} className="space-y-1">
                  <Skeleton className="h-4 w-24 bg-gray-200 dark:bg-gray-700" />
                  <Skeleton className="h-6 w-16 bg-gray-300 dark:bg-gray-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <ListSkeleton />
      </div>
    </div>
  );
}
