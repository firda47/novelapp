// Engagement metrics component
import { NovelStatisticsResponse } from "@/src/lib/validations/user-validation";
import { formatNumber } from "@/src/utils/timeAgo";

export function EngagementMetrics({
  novels,
}: {
  novels: NovelStatisticsResponse[];
}) {
  const totalChapters = novels.reduce(
    (sum, novel) => sum + novel.total_chapters,
    0
  );
  const avgChapters =
    novels.length > 0 ? Math.round(totalChapters / novels.length) : 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
        Reader Engagement
      </h2>
      <div className="space-y-4">
        <div>
          <h3 className="text-sm text-gray-500 dark:text-gray-400">
            Total Chapters
          </h3>
          <p className="text-xl font-semibold text-gray-800 dark:text-white/90 mt-1">
            {formatNumber(totalChapters)}
          </p>
        </div>
        <div>
          <h3 className="text-sm text-gray-500 dark:text-gray-400">
            Average per Novel
          </h3>
          <p className="text-xl font-semibold text-gray-800 dark:text-white/90 mt-1">
            {formatNumber(avgChapters)}
          </p>
        </div>
      </div>
    </div>
  );
}
