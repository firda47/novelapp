export function ReviewFormSkeleton() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-800 dark:bg-gray-900 animate-pulse">
      {/* ComponentCard Skeletons */}
      <div className="mb-4 space-y-4">
        <div className="h-6 w-1/4 bg-gray-200 rounded dark:bg-gray-700"></div>
        <div className="h-4 w-3/4 bg-gray-200 rounded dark:bg-gray-700"></div>

        <div className="p-4 border rounded-lg dark:border-gray-700">
          <div className="h-6 w-1/4 bg-gray-200 rounded dark:bg-gray-700 mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded dark:bg-gray-700 mb-4"></div>
          <div className="h-32 w-full bg-gray-200 rounded-md dark:bg-gray-700"></div>
        </div>
      </div>

      {/* Radio Options Skeleton */}
      <div className="mb-4">
        <div className="h-5 w-1/6 bg-gray-200 rounded dark:bg-gray-700 mb-3"></div>
        <div className="flex flex-wrap gap-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center">
              <div className="h-5 w-5 bg-gray-200 rounded-full dark:bg-gray-700 mr-2"></div>
              <div className="h-4 w-16 bg-gray-200 rounded dark:bg-gray-700"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button Skeleton */}
      <div className="h-10 w-full bg-gray-200 rounded-md dark:bg-gray-700"></div>
    </div>
  );
}
