import { MoreDotIcon } from "@/src/icons";

export function DashboardCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-5 pt-5 bg-white shadow-default rounded-2xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">
        <div className="flex justify-between">
          <div>
            <div className="h-6 w-40 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
            <div className="h-4 w-56 bg-gray-100 rounded mt-2 dark:bg-gray-800 animate-pulse"></div>
          </div>
          <div className="relative inline-block">
            <button disabled className="text-gray-300 dark:text-gray-600">
              <MoreDotIcon />
            </button>
          </div>
        </div>

        <div className="relative mt-6">
          <div className="max-h-[330px] flex items-center justify-center">
            <div className="h-64 w-64 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
          </div>

          <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-[95%] rounded-full bg-gray-200 px-3 py-1 h-6 w-16 dark:bg-gray-700 animate-pulse"></div>
        </div>

        <div className="h-4 w-full max-w-[380px] bg-gray-100 rounded mx-auto mt-10 dark:bg-gray-800 animate-pulse"></div>
      </div>

      <div className="flex items-center justify-center gap-5 px-6 py-3.5 sm:gap-8 sm:py-5">
        <div className="text-center">
          <div className="h-3 w-16 bg-gray-100 rounded mb-2 mx-auto dark:bg-gray-800 animate-pulse"></div>
          <div className="h-5 w-20 bg-gray-200 rounded mx-auto dark:bg-gray-700 animate-pulse"></div>
        </div>

        <div className="w-px bg-gray-200 h-7 dark:bg-gray-800"></div>

        <div className="text-center">
          <div className="h-3 w-16 bg-gray-100 rounded mb-2 mx-auto dark:bg-gray-800 animate-pulse"></div>
          <div className="h-5 w-20 bg-gray-200 rounded mx-auto dark:bg-gray-700 animate-pulse"></div>
        </div>

        <div className="w-px bg-gray-200 h-7 dark:bg-gray-800"></div>

        <div className="text-center">
          <div className="h-3 w-16 bg-gray-100 rounded mb-2 mx-auto dark:bg-gray-800 animate-pulse"></div>
          <div className="h-5 w-20 bg-gray-200 rounded mx-auto dark:bg-gray-700 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
