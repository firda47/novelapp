import { RevenueVisibility } from "@/src/lib/dtos/user-dto";
import Badge from "../../ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { formatNumber } from "@/src/utils/timeAgo";

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  visibility = "detailed",
}: {
  title: string;
  value?: number;
  change?: number;
  icon: React.ComponentType<{ className?: string }>;
  visibility?: RevenueVisibility;
}) {
  const isHidden =
    visibility === "none" && title.toLowerCase().includes("coin");
  const isPositive = change && change >= 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
            <Icon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {title}
            </h3>

            <p className="text-xl font-semibold text-gray-800 dark:text-white/90 mt-1">
              {isHidden ? "Hidden" : value ? formatNumber(value) : "N/A"}
            </p>
          </div>
        </div>

        {change !== undefined && !isHidden && (
          <Badge color={isPositive ? "success" : "error"}>
            {isPositive ? (
              <ArrowUpIcon className="h-3 w-3 mr-1" />
            ) : (
              <ArrowDownIcon className="h-3 w-3 mr-1" />
            )}
            {Math.abs(change)}%
          </Badge>
        )}
      </div>
    </div>
  );
}
