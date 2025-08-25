import { Skeleton } from "@/components/ui/skeleton";
import { Medal, BookOpen, Trophy, AlertCircle } from "lucide-react";

export function LeaderboardSkeleton() {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="mb-8 text-center">
        <Skeleton className="h-8 w-64 mx-auto bg-gray-200 dark:bg-gray-700" />
      </div>

      {/* Podium Section Skeleton */}
      <div className="mb-12">
        <div className="grid grid-cols-4 gap-2 md:gap-4 items-end justify-center h-64">
          {[1, 2, 3, 4].map((position) => (
            <div
              key={position}
              className={`flex flex-col items-center ${
                position === 1
                  ? "order-2"
                  : position === 2
                    ? "order-1"
                    : "order-3"
              }`}
            >
              {/* Podium Skeleton */}
              <div className={`relative w-full ${getHeightSkeleton(position)}`}>
                <div
                  className={`absolute bottom-0 w-full rounded-t-lg ${getMedalColorSkeleton(position)}`}
                >
                  <div className="flex flex-col items-center justify-end pb-2 h-full">
                    <Skeleton className="h-6 w-6 rounded-full bg-white/80 dark:bg-gray-800/80 mb-1" />
                  </div>
                </div>
                {/* Avatar Skeleton */}
                <div className="absolute -top-8 md:-top-12 left-1/2 transform -translate-x-1/2">
                  <Skeleton className="h-16 w-16 md:h-20 md:w-20 rounded-full border-4 border-white dark:border-gray-800 bg-gray-300 dark:bg-gray-600" />
                </div>
              </div>
              {/* Title Skeleton */}
              <Skeleton className="mt-2 h-4 w-20 bg-gray-200 dark:bg-gray-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Table Section Skeleton */}
      <div className="rounded-lg border bg-background shadow-sm mt-4">
        <div className="overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 border-b">
            {["Rank", "Novel", "Author", "Status", "Chapters"].map((header) => (
              <div
                key={header}
                className={`${header === "Novel" ? "col-span-5" : header === "Author" ? "col-span-3" : "col-span-2"}`}
              >
                <Skeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700" />
              </div>
            ))}
          </div>

          {/* Table Rows */}
          <div className="divide-y">
            {[1, 2, 3, 4, 5].map((row) => (
              <div key={row} className="grid grid-cols-12 gap-4 p-4">
                <div className="col-span-2">
                  <Skeleton className="h-4 w-6 bg-gray-200 dark:bg-gray-700" />
                </div>
                <div className="col-span-5 flex items-center space-x-4">
                  <Skeleton className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32 bg-gray-200 dark:bg-gray-700" />
                    <Skeleton className="h-3 w-20 bg-gray-200 dark:bg-gray-700" />
                  </div>
                </div>
                <div className="col-span-3">
                  <Skeleton className="h-4 w-24 bg-gray-200 dark:bg-gray-700" />
                </div>
                <div className="col-span-2">
                  <Skeleton className="h-4 w-8 bg-gray-200 dark:bg-gray-700 ml-auto" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions for skeleton
const getMedalColorSkeleton = (position: number) => {
  switch (position) {
    case 1:
      return "bg-yellow-200 dark:bg-yellow-900/30";
    case 2:
      return "bg-gray-200 dark:bg-gray-700";
    case 3:
      return "bg-amber-200 dark:bg-amber-900/30";
    default:
      return "bg-blue-200 dark:bg-blue-900/30";
  }
};

const getHeightSkeleton = (position: number) => {
  switch (position) {
    case 1:
      return "h-56 md:h-72";
    case 2:
      return "h-48 md:h-64";
    case 3:
      return "h-40 md:h-56";
    default:
      return "h-32 md:h-48";
  }
};
