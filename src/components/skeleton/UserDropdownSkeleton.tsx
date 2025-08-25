export default function UserDropdownSkeleton() {
  return (
    <div className="relative">
      {/* Button Skeleton */}
      <div className="flex items-center">
        <div className="mr-3 overflow-hidden rounded-full h-11 w-11 bg-gray-200 dark:bg-gray-700 animate-pulse"></div>

        <div className="flex items-center">
          <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-600 w-20 mr-1 animate-pulse"></div>
          <div className="h-5 w-5 bg-gray-200 rounded-full dark:bg-gray-700 animate-pulse"></div>
        </div>
      </div>

      {/* Dropdown Skeleton */}
      <div className="absolute right-0 mt-[17px] w-[260px] rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark animate-pulse">
        {/* User info */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 animate-pulse"></div>
          <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-1/2 animate-pulse"></div>
        </div>

        {/* Menu items */}
        <ul className="flex flex-col gap-1 pt-4 pb-3 border-b border-gray-200 dark:border-gray-800">
          {[1, 2, 3].map((item) => (
            <li key={item}>
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg">
                <div className="h-6 w-6 bg-gray-200 rounded-full dark:bg-gray-700 animate-pulse"></div>
                <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-3/4 animate-pulse"></div>
              </div>
            </li>
          ))}
        </ul>

        {/* Sign out button */}
        <div className="flex items-center gap-3 px-3 py-2 mt-3 rounded-lg">
          <div className="h-6 w-6 bg-gray-200 rounded-full dark:bg-gray-700 animate-pulse"></div>
          <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-600 w-1/4 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
