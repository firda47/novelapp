export function NovelOverviewStatsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 animate-pulse">
      {/* Total Coins Card Skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-xl dark:bg-amber-900/30"></div>
          <div className="space-y-2">
            <div className="h-4 w-20 bg-gray-200 rounded-full dark:bg-gray-700"></div>
            <div className="h-7 w-24 bg-gray-300 rounded-full dark:bg-gray-600"></div>
          </div>
        </div>
        <div className="mt-4">
          <div className="h-6 w-28 bg-gray-200 rounded-full dark:bg-gray-700"></div>
        </div>
      </div>

      {/* Total Transactions Card Skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl dark:bg-blue-900/30"></div>
          <div className="space-y-2">
            <div className="h-4 w-28 bg-gray-200 rounded-full dark:bg-gray-700"></div>
            <div className="h-7 w-24 bg-gray-300 rounded-full dark:bg-gray-600"></div>
          </div>
        </div>
        <div className="mt-4">
          <div className="h-6 w-16 bg-gray-200 rounded-full dark:bg-gray-700"></div>
        </div>
      </div>

      {/* Total Novels Card Skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl dark:bg-green-900/30"></div>
          <div className="space-y-2">
            <div className="h-4 w-20 bg-gray-200 rounded-full dark:bg-gray-700"></div>
            <div className="h-7 w-24 bg-gray-300 rounded-full dark:bg-gray-600"></div>
          </div>
        </div>
        <div className="mt-4">
          <div className="h-6 w-16 bg-gray-200 rounded-full dark:bg-gray-700"></div>
        </div>
      </div>
    </div>
  );
}
export function TopPerformersStatsSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] h-full animate-pulse">
      <div className="h-6 w-48 bg-gray-200 rounded-full dark:bg-gray-700 mb-4"></div>
      <div className="space-y-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg dark:bg-gray-800"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-1/2"></div>
            </div>
            <div className="h-6 w-10 bg-gray-200 rounded-full dark:bg-gray-700"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function NovelTrendsChartSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] animate-pulse">
      <div className="h-6 w-48 bg-gray-200 rounded-full dark:bg-gray-700 mb-4"></div>
      <div className="h-[350px] bg-gray-100 rounded-lg dark:bg-gray-800">
        {/* Chart placeholder with axis */}
        <div className="h-full flex flex-col">
          <div className="flex-1 flex items-end space-x-2 px-4 pb-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-t"
                style={{ height: `${Math.random() * 80 + 20}%` }}
              ></div>
            ))}
          </div>
          <div className="h-8 flex justify-between items-center px-4 border-t border-gray-200 dark:border-gray-700">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-3 w-10 bg-gray-200 dark:bg-gray-700 rounded-full"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
