import { RevenueVisibility } from "@/src/lib/dtos/user-dto";
import { NovelStatisticsResponse } from "@/src/lib/validations/user-validation";
import { formatNumber } from "@/src/utils/timeAgo";

export function TopPerformersCard({
  novels,
  visibility,
}: {
  novels: NovelStatisticsResponse[];
  visibility: RevenueVisibility;
}) {
  const topNovels = novels.slice(0, 5);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
        Top Performing Novels
      </h2>
      <div className="space-y-3">
        {topNovels.map((novel, index) => (
          <div key={novel.novel_id} className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                index === 0
                  ? "bg-amber-100 dark:bg-amber-900/30"
                  : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  index === 0
                    ? "text-amber-800 dark:text-amber-200"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {index + 1}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-800 truncate dark:text-white/90">
                {novel.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {novel.total_chapters} chapters
              </p>
            </div>
            {visibility !== "none" && (
              <div className="text-sm font-medium text-gray-800 dark:text-white/90">
                {formatNumber(novel.total_coins)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
