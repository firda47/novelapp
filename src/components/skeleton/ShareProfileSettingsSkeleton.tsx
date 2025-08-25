import { Skeleton } from "./Skeleton";

export function ShareProfileSettingsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="p-0 border-none shadow-none">
        {/* Card Header Skeleton */}
        <div className="p-0 border-none shadow-none space-y-2 mb-6">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
            <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700" />
          </div>
          <Skeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Card Content Skeleton */}
        <div className="p-0 border-none shadow-none">
          <div className="space-y-6">
            {/* Enable Sharing Toggle */}
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-2">
                <Skeleton className="h-5 w-40 bg-gray-200 dark:bg-gray-700" />
                <Skeleton className="h-4 w-56 bg-gray-200 dark:bg-gray-700" />
              </div>
              <Skeleton className="h-6 w-11 rounded-full bg-gray-200 dark:bg-gray-700" />
            </div>

            {/* Conditional Content Skeleton */}
            <div className="space-y-6">
              {/* Revenue Visibility Settings */}
              <div className="space-y-3 rounded-lg border p-4">
                <div className="flex items-center gap-2 space-y-0.5">
                  <Skeleton className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <Skeleton className="h-5 w-40 bg-gray-200 dark:bg-gray-700" />
                </div>
                <Skeleton className="h-4 w-56 bg-gray-200 dark:bg-gray-700 mt-1" />

                <div className="flex flex-col space-y-3 mt-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center space-x-3">
                      <Skeleton className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
                      <div className="flex items-center gap-2">
                        {item !== 2 && (
                          <Skeleton className="h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-700" />
                        )}
                        <Skeleton
                          className="h-4 bg-gray-200 dark:bg-gray-700"
                          style={{ width: `${Math.random() * 100 + 120}px` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Detail Level Skeleton (conditional) */}
              <div className="rounded-lg border p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <Skeleton className="h-5 w-44 bg-gray-200 dark:bg-gray-700" />
                </div>
                <Skeleton className="h-10 w-full bg-gray-100 dark:bg-gray-800" />
                <Skeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700" />
              </div>

              {/* Additional Sharing Options */}
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="flex flex-row items-center justify-between rounded-lg border p-4"
                >
                  <div className="space-y-2">
                    <Skeleton
                      className="h-5 bg-gray-200 dark:bg-gray-700"
                      style={{ width: `${Math.random() * 50 + 100}px` }}
                    />
                    <Skeleton
                      className="h-4 bg-gray-200 dark:bg-gray-700"
                      style={{ width: `${Math.random() * 100 + 150}px` }}
                    />
                  </div>
                  <Skeleton className="h-6 w-11 rounded-full bg-gray-200 dark:bg-gray-700" />
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <Skeleton className="h-10 w-full sm:w-32 bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
      </div>
    </div>
  );
}
