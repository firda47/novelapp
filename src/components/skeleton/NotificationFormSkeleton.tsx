import { Skeleton } from "./Skeleton";

export function NotificationFormSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Radio Group Section */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-32 bg-gray-200 dark:bg-gray-700" />
        <div className="flex flex-col space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center space-x-3">
              <Skeleton className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
              <Skeleton
                className="h-4 bg-gray-200 dark:bg-gray-700"
                style={{ width: `${Math.random() * 100 + 100}px` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Email Notifications Section */}
      <div>
        <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700 mb-4" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex flex-row items-center justify-between rounded-lg border p-4"
            >
              <div className="space-y-2">
                <Skeleton
                  className="h-5 bg-gray-200 dark:bg-gray-700"
                  style={{ width: `${Math.random() * 100 + 100}px` }}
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
      </div>

      {/* Mobile Settings Section */}
      <div className="flex flex-row items-start space-x-3 space-y-0">
        <Skeleton className="h-6 w-11 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="space-y-2">
          <Skeleton className="h-5 bg-gray-200 dark:bg-gray-700 w-64" />
          <Skeleton className="h-4 bg-gray-200 dark:bg-gray-700 w-72" />
        </div>
      </div>

      {/* Submit Button */}
      <Skeleton className="h-10 w-40 bg-gray-200 dark:bg-gray-700" />
    </div>
  );
}
