"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Clock,
  BarChart2,
  MessageSquare,
  Eye,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import ResponsiveImage from "../../ui/images/ResponsiveImage";
import Link from "next/link";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";

interface NovelSubmissionCardProps {
  novel: NovelDetailResponse;
  className?: string;
  onClick?: () => void;
  userID: number;
}

export const NovelSubmissionCard = ({
  novel,
  className,
  userID,
  onClick,
}: NovelSubmissionCardProps) => {
  return (
    <Link href={`/dashboard/novels/${userID}/${novel.novel_id}/attempt`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "group flex h-full w-full overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500/50",
          className
        )}
        onClick={onClick}
      >
        {/* Cover Image */}
        <div className="relative h-full w-32 shrink-0 sm:w-40">
          {novel.cover ? (
            <ResponsiveImage
              // src={novel.cover}
              // alt={novel.title}
              // fill
              url={novel.cover}
              unoptimized={true}
              className="object-cover"
              // sizes="(max-width: 640px) 128px, 160px"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gray-100 dark:bg-gray-700">
              <BookOpen className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
          )}

          {/* Status Badge */}
          <div
            className={cn(
              "absolute left-2 top-2 rounded-full px-2 py-1 text-xs font-medium",
              novel.status === "ongoing"
                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200"
                : "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200"
            )}
          >
            {novel.status === "ongoing" ? "Ongoing" : "Completed"}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4">
          {/* Title and Metadata */}
          <div className="flex-1">
            <h3 className="line-clamp-2 text-lg font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {novel.title}
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              by {novel.pen_name}
            </p>

            {/* Genres */}
            <div className="mt-2 flex flex-wrap gap-1">
              {novel.genres &&
                novel.genres.slice(0, 3).map((genre: any) => (
                  <span
                    key={genre.genre_id}
                    className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                  >
                    {genre.name}
                  </span>
                ))}
              {novel.genres && novel.genres.length > 3 && (
                <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  +{novel.genres.length - 3}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
              {novel.description || "No description available"}
            </p>
          </div>

          {/* Stats */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-gray-500 dark:text-gray-400 sm:grid-cols-4">
            <div className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              <span>{novel.total_chapters} ch</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart2 className="h-3 w-3" />
              <span>{novel.total_words && novel.total_words} words</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{novel.total_views}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              <span>{novel.total_comments}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-700">
            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="h-3 w-3" />

              <RelativeTimeCard date={novel.created_at ?? new Date()} />
              {novel.is_collaborative && (
                <div className="flex items-center gap-1 rounded-full bg-purple-100 px-2 py-1 text-xs text-purple-800 dark:bg-purple-900/30 dark:text-purple-200">
                  <Users className="h-3 w-3" />
                  <span>Collaborative</span>
                </div>
              )}
            </div>
            <div className="flex flex-row items-center gap-1 ">
              <Clock className="h-3 w-3" />
              <RelativeTimeCard date={novel.updated_at ?? new Date()} />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

// Usage Example:
// <NovelSubmissionCard
//   novel={novelData}
//   className="w-full"
//   onClick={() => navigateToNovel(novelData.novel_id)}
// />
