export function ContentFilterSkeleton() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md mb-6 dark:border-gray-700 dark:bg-gray-800 animate-pulse">
      {/* Header */}
      <div className="h-7 w-1/3 bg-gray-200 rounded dark:bg-gray-700 mb-4"></div>

      {/* Input Field */}
      <div className="mb-4">
        <div className="h-5 w-1/2 bg-gray-200 rounded dark:bg-gray-700 mb-2"></div>
        <div className="h-10 w-full bg-gray-200 rounded-md dark:bg-gray-700"></div>
      </div>

      {/* Button */}
      <div className="h-10 w-full bg-gray-200 rounded-md dark:bg-gray-700 mb-6"></div>

      {/* Analysis Results Skeleton */}
      <div className="mt-6">
        <div className="h-6 w-1/2 bg-gray-200 rounded dark:bg-gray-700 mb-4"></div>

        {/* Chapter Results - Repeat 3 times for skeleton */}
        {[1, 2, 3].map((item) => (
          <div key={item} className="mb-4 border-t pt-4 dark:border-gray-700">
            <div className="h-5 w-1/4 bg-gray-200 rounded dark:bg-gray-700 mb-3"></div>

            {/* Stats */}
            <div className="space-y-2 mb-3">
              <div className="h-4 w-1/3 bg-gray-200 rounded dark:bg-gray-700"></div>
              <div className="h-4 w-1/3 bg-gray-200 rounded dark:bg-gray-700"></div>
              <div className="h-4 w-1/3 bg-gray-200 rounded dark:bg-gray-700"></div>
            </div>

            {/* Findings Section */}
            <div className="space-y-3">
              <div className="h-5 w-1/2 bg-gray-200 rounded dark:bg-gray-700"></div>
              <ul className="space-y-2 ml-6">
                <li className="h-4 w-3/4 bg-gray-200 rounded dark:bg-gray-700"></li>
                <li className="h-4 w-2/3 bg-gray-200 rounded dark:bg-gray-700"></li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
