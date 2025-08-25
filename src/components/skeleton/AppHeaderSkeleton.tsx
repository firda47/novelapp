const AppHeaderSkeleton = () => (
  <header className="sticky top-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-999">
    <div className="flex items-center justify-between p-4 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 bg-gray-300 rounded-lg dark:bg-gray-700"></div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-700 w-32"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-24"></div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-10 bg-gray-300 rounded-md dark:bg-gray-700 w-24"></div>
        <div className="h-10 w-10 bg-gray-300 rounded-full dark:bg-gray-700"></div>
      </div>
    </div>
  </header>
);

export default AppHeaderSkeleton;
