export function NotificationCardSkeleton() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs transition-all dark:border-gray-700 dark:bg-gray-800 animate-pulse">
      <div className="flex gap-4">
        {/* Skeleton Icon */}
        <div className="relative flex-shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Skeleton Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="h-4 w-3/5 rounded bg-gray-300 dark:bg-gray-600" />
            <div className="h-3 w-12 rounded bg-gray-200 dark:bg-gray-700" />
          </div>

          <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-4/5 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}
