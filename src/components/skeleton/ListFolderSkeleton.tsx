export default function ListFolderSkeleton() {
  return (
    <li className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between p-4 animate-pulse">
        <div className="flex items-center gap-4 min-w-0">
          {/* Icon Skeleton */}
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700">
            <div className="h-5 w-5 bg-gray-300 dark:bg-gray-600 rounded" />
          </div>

          {/* Text Skeleton */}
          <div className="min-w-0 space-y-2">
            <div className="h-4 w-48 bg-gray-200 dark:bg-gray-600 rounded" />
            <div className="flex gap-3 mt-1">
              <div className="h-3 w-16 bg-gray-200 dark:bg-gray-600 rounded" />
              <div className="h-3 w-32 bg-gray-200 dark:bg-gray-600 rounded" />
            </div>
          </div>
        </div>

        {/* Buttons Skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-gray-200 dark:bg-gray-700" />
          <div className="h-8 w-8 rounded-md bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </li>
  );
}
