import { NovelStatisticsResponse } from "@/src/lib/validations/user-validation";
import { EmptyStatsState } from "./EmptyStatsState";
import { AlertCircleIcon } from "lucide-react";
import Badge from "../../ui/badge/Badge";

export function TopPerformersStats({
  novelStats,
}: {
  novelStats: NovelStatisticsResponse[] | null;
}) {
  if (!novelStats || novelStats.length === 0) {
    return (
      <EmptyStatsState
        title="No novel performance data"
        description="Performance data is either hidden or not available"
        icon={AlertCircleIcon}
      />
    );
  }

  // Sort by coins and take top 3
  const topPerformers = [...novelStats]
    .sort((a, b) => b.total_coins - a.total_coins)
    .slice(0, 3);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] h-full">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
        Top Performing Novels
      </h2>
      <div className="space-y-4">
        {topPerformers.map((novel, index) => (
          <div key={novel.novel_id} className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg dark:bg-gray-800">
              <span className="font-medium text-gray-800 dark:text-white/90">
                #{index + 1}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-800 truncate dark:text-white/90">
                {novel.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {novel.total_coins.toLocaleString()} coins
              </p>
            </div>
            <Badge
              color={index === 0 ? "success" : index === 1 ? "info" : "warning"}
            >
              {index === 0 ? "Top" : index === 1 ? "2nd" : "3rd"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
