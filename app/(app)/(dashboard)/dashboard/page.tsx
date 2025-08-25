import TimeAgoCell from "@/src/components/atoms/TimeAgoCell";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import {
  NovelOverviewStatsSkeleton,
  NovelTrendsChartSkeleton,
  TopPerformersStatsSkeleton,
} from "@/src/components/skeleton/StatsSkeleton";
import NovelStatisticsPageWrapper from "@/src/components/views/user-statistic/UserStatisticPage";
import { Minus } from "lucide-react";
import type { Metadata } from "next";
import React, { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard Fiksi +",
  description:
    "Displayed All Available of user statistics in activity of Fiksi +",
};
export default async function DashboardPage() {
  const periodStart = new Date();
  periodStart.setDate(periodStart.getDate() - 30);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
          Revenue
        </h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <TimeAgoCell date={periodStart} />
          <Minus />
          <p>Now</p>
        </div>
      </div>

      <Suspense
        fallback={
          <React.Fragment>
            <NovelOverviewStatsSkeleton />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <NovelTrendsChartSkeleton />
              </div>
              <div>
                <TopPerformersStatsSkeleton />
              </div>
            </div>
            <div className="mt-6 w-full">
              <ListSkeleton />
            </div>
          </React.Fragment>
        }
      >
        <NovelStatisticsPageWrapper />
      </Suspense>
    </div>
  );
}
