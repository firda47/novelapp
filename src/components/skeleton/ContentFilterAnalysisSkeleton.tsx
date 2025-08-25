export function ContentFilterAnalysisSkeleton() {
  return (
    <div
      role="status"
      className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 animate-pulse space-y-6"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 w-40 bg-gray-200 rounded dark:bg-gray-600" />
          <div className="h-3 w-64 bg-gray-300 rounded dark:bg-gray-700" />
        </div>
      </div>

      {/* Input Section */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="h-3 w-48 bg-gray-200 rounded dark:bg-gray-600" />
          <div className="h-11 w-full bg-gray-100 rounded-lg dark:bg-gray-700" />
          <div className="h-2.5 w-64 bg-gray-300 rounded dark:bg-gray-600" />
        </div>

        {/* Button */}
        <div className="h-11 w-full bg-gray-200 rounded-lg dark:bg-gray-700" />
      </div>

      {/* Analysis Summary (Skeleton Placeholder) */}
      <div className="space-y-6">
        <div className="h-4 w-40 bg-gray-200 rounded dark:bg-gray-600" />

        {[...Array(1)].map((_, i) => (
          <div
            key={i}
            className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/50"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-36 bg-gray-200 rounded dark:bg-gray-600" />
              <div className="flex gap-2">
                <div className="h-2 w-20 bg-gray-300 rounded dark:bg-gray-600" />
                <div className="h-2 w-24 bg-gray-300 rounded dark:bg-gray-600" />
              </div>
            </div>

            <div className="space-y-4">
              {[...Array(2)].map((_, j) => (
                <div key={j} className="space-y-2">
                  <div className="h-3 w-48 bg-gray-200 rounded dark:bg-gray-600" />
                  <div className="space-y-1 pl-4">
                    <div className="h-2 w-80 bg-gray-300 rounded dark:bg-gray-700" />
                    <div className="h-2 w-72 bg-gray-300 rounded dark:bg-gray-700" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
