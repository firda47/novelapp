"use client";

import { motion } from "framer-motion";

export const NovelSubmissionCardSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 1 }}
      transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
      className="flex h-full w-full overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Cover Image Skeleton */}
      <div className="h-full w-32 shrink-0 bg-gray-200 dark:bg-gray-700 sm:w-40" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-4">
        {/* Title and Metadata */}
        <div className="flex-1 space-y-3">
          <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />

          {/* Genres Skeleton */}
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Description Skeleton */}
          <div className="space-y-2">
            <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-3 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>

        {/* Stats Skeleton */}
        <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="h-3 w-8 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          ))}
        </div>

        {/* Footer Skeleton */}
        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="h-3 w-16 rounded bg-gray-200 dark:bg-gray-700" />
          </div>
          <div className="h-5 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </motion.div>
  );
};

// Usage Example:
// {loading ? <NovelSubmissionCardSkeleton /> : <NovelCard novel={novel} />}
