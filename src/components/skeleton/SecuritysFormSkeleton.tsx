import { Skeleton } from "./Skeleton";

export function SecurityFormSkeleton() {
  return (
    <div className="space-y-6 max-w-md animate-pulse">
      <div className="border-none shadow-none">
        {/* Card Header Skeleton */}
        <div className="p-0 flex flex-row items-center justify-between mb-4">
          <div className="space-y-2">
            <Skeleton className="h-6 w-32 bg-gray-200 dark:bg-gray-700" />
            <Skeleton className="h-4 w-64 bg-gray-200 dark:bg-gray-700" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Card Content Skeleton */}
        <div className="space-y-4 p-0">
          {/* Current Password Field */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-36 bg-gray-200 dark:bg-gray-700" />
            <Skeleton className="h-10 w-full bg-gray-100 dark:bg-gray-800" />
          </div>

          {/* New Password Field */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-28 bg-gray-200 dark:bg-gray-700" />
            <Skeleton className="h-10 w-full bg-gray-100 dark:bg-gray-800" />
          </div>
        </div>

        {/* Card Footer Skeleton */}
        <div className="p-0 mt-6">
          <Skeleton className="h-10 w-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}
