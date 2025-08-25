import PageBreadcrumb from "../common/PageBreadCrumb";

export const NovelCardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      {/* Header with icon and title */}
      <div className="flex items-start justify-between">
        <div className="flex items-center">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <div className="w-6 h-6 bg-gray-300 rounded-full dark:bg-gray-600" />
          </div>
          <div className="ml-3">
            <div className="h-5 bg-gray-200 rounded-full dark:bg-gray-700 w-32 mb-2" />
            <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-16" />
          </div>
        </div>
        <div className="h-5 bg-gray-200 rounded-full dark:bg-gray-700 w-20" />
      </div>

      {/* Synopsis */}
      <div className="mt-3 space-y-2">
        <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-full" />
        <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-4/5" />
      </div>

      {/* Stats grid */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-16 mb-1" />
            <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-12" />
          </div>
        ))}
      </div>

      {/* Collaborators section */}
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-24 mb-2" />
        <div className="flex space-x-2">
          <div className="h-5 bg-gray-200 rounded-full dark:bg-gray-700 w-12" />
          <div className="h-5 bg-gray-200 rounded-full dark:bg-gray-700 w-10" />
        </div>
      </div>
    </div>
  );
};

export default function NovelsInReviewLoading() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Novels in Review" />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        {/* Header skeleton */}
        <div className="mx-auto w-full max-w-[630px] text-center mb-8">
          <div className="h-8 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mx-auto mb-4" />
          <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-5/6 mx-auto" />
          <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <NovelCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
