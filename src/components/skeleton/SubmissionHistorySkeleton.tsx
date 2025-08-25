export function SubmissionHistorySkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-pulse ${className}`}
    >
      <div className="flex flex-col">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-20 h-5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div className="w-16 h-4 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          </div>
          <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Detail Content Skeleton */}
        <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-3 space-y-6">
          {/* Submission Notes */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
            <div className="flex-1 space-y-2">
              <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="w-3/4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>

          {/* Review Items Skeleton (2 items as placeholder) */}
          {[...Array(2)].map((_, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-16 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
                <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="w-2/3 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
