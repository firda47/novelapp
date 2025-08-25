import PageBreadcrumb from "../common/PageBreadCrumb";
import ParagraphSkeleton from "./ParagraphSkeleton";

const NovelDetailSkeleton = () => {
  return (
    <div>
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-6xl">
          {/* Book Cover and Basic Info */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Cover Image */}
            <div className="md:col-span-1">
              <div className="sticky top-8">
                {/* Cover Image Skeleton */}
                <div className="aspect-[2/3] w-full overflow-hidden rounded-xl shadow-lg bg-gray-200 dark:bg-gray-700 animate-pulse"></div>

                {/* Status Badge Skeleton */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
                  <div className="h-6 w-24 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
                </div>

                {/* Metadata Skeleton */}
                <div className="mt-6 space-y-3">
                  <div className="h-4 w-full bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
                  <div className="h-4 w-5/6 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2">
              {/* Title and Author Skeleton */}
              <div className="mb-6">
                <div className="h-10 w-3/4 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse mb-3"></div>
                <div className="h-5 w-1/3 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
              </div>

              {/* Synopsis Skeleton */}
              <div className="mb-8">
                <div className="h-6 w-24 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse mb-3"></div>
                <ParagraphSkeleton />
              </div>

              {/* Collaborators Skeleton */}
              <div className="mb-8">
                <div className="h-6 w-32 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse mb-3"></div>
                <div className="flex flex-wrap gap-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"
                    ></div>
                  ))}
                </div>
              </div>

              {/* Revision Notes Skeleton */}
              <div className="mb-8">
                <div className="h-6 w-36 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse mb-3"></div>
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
                  <ParagraphSkeleton />
                </div>
              </div>

              {/* Action Buttons Skeleton */}
              <div className="flex flex-wrap gap-4">
                <div className="h-10 w-32 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse"></div>
                <div className="h-10 w-32 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse"></div>
                <div className="h-10 w-32 bg-gray-200 rounded-lg dark:bg-gray-700 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NovelDetailSkeleton;
