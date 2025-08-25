import {
  TotalStatisticsResponse,
  TrendsResponse,
} from "@/src/lib/dtos/user-dto";
import { EmptyStatsState } from "./EmptyStatsState";
import {
  BarChartIcon,
  BookTextIcon,
  CoinsIcon,
  EyeOffIcon,
  TrendingUpIcon,
} from "lucide-react";
import Badge from "../../ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon } from "@/src/icons";

export function NovelOverviewStats({
  totalStats,
  trendsData,
}: {
  totalStats: TotalStatisticsResponse | null;
  trendsData: TrendsResponse[] | null;
}) {
  const isEmptyStats =
    !totalStats ||
    (totalStats.total_coins === 0 &&
      totalStats.total_transactions === 0 &&
      totalStats.total_novels === 0) ||
    !trendsData;

  if (isEmptyStats) {
    return (
      <EmptyStatsState
        title="No statistics available"
        description="The statistics data is either hidden or not available for this period"
        icon={EyeOffIcon}
      />
    );
  }
  // Calculate growth percentage
  const calculateGrowth = (current: number, previous: number) => {
    if (previous === 0) return 100;
    return ((current - previous) / previous) * 100;
  };

  // Get previous period data (assuming trendsData is sorted chronologically)
  const currentPeriod = trendsData[trendsData.length - 1];
  const previousPeriod =
    trendsData.length > 1 ? trendsData[trendsData.length - 2] : null;

  const coinsGrowth = previousPeriod
    ? calculateGrowth(currentPeriod.total_coins, previousPeriod.total_coins)
    : 0;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Total Coins Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-xl dark:bg-amber-900/30">
            <CoinsIcon className="text-amber-600 size-6 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Coins
            </p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {totalStats.total_coins.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color={coinsGrowth >= 0 ? "success" : "error"}>
            {coinsGrowth >= 0 ? (
              <ArrowUpIcon className="size-3" />
            ) : (
              <ArrowDownIcon className="size-3" />
            )}
            {Math.abs(coinsGrowth).toFixed(1)}%{" "}
            {previousPeriod ? "from last period" : ""}
          </Badge>
        </div>
      </div>

      {/* Total Transactions Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl dark:bg-blue-900/30">
            <BarChartIcon className="text-blue-600 size-6 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Transactions
            </p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {totalStats.total_transactions.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color="info">
            <TrendingUpIcon className="size-3" />
            Active
          </Badge>
        </div>
      </div>

      {/* Total Novels Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl dark:bg-green-900/30">
            <BookTextIcon className="text-green-600 size-6 dark:text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Novels
            </p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {totalStats.total_novels.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color="success">
            <ArrowUpIcon className="size-3" />
            {totalStats.total_novels > 0 ? "Active" : "No data"}
          </Badge>
        </div>
      </div>
    </div>
  );
}
