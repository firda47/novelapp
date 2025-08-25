import { getServerSession } from "next-auth";
import React from "react";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {
  getNovelStatistics,
  getPortfolio,
  getTotalStatistics,
  getTrends,
} from "@/src/lib/services/server/user-service";
import { StatisticsRequest } from "@/src/lib/dtos/user-dto";
import { NovelsStatsTable } from "../../ui/table/novel-statistic-table";
import EmptyComponent from "../projects/EmptyComponent";
import { NovelTrendsChart } from "./ChartUserStatistic";
import { EmptyNovelStats } from "./AllEmptyStats";
import { NovelOverviewStats } from "./NovelOverviewStats";
import { TopPerformersStats } from "./TopPerfomStat";
import { MODE } from "@/src/lib/config/config";
import {
  getNovelStatisticsAction,
  getTotalStatisticsAction,
  getTrendsAction,
} from "@/src/lib/action/user-action";

export default async function NovelStatisticsPageWrapper() {
  const [session] = await Promise.all([getServerSession(authOptions)]);

  if (!session || !session.accessToken) {
    return (
      <p className="text-red-500">You must be logged in to access this page.</p>
    );
  }

  const periodStart = new Date();
  periodStart.setDate(periodStart.getDate() - 30);

  const statsRequest: StatisticsRequest = {
    period: "all_time",
  };

  const [totalStats, novelStats, trendsData] = await Promise.all([
    getTotalStatisticsAction(session, statsRequest),
    getNovelStatisticsAction(session, statsRequest),
    getTrendsAction(session, statsRequest),
  ]);
  // console.log(
  //   "🚀 ~ NovelStatisticsPageWrapper ~ trendsData:",
  //   trendsData.payload.data
  // );

  const isAllEmpty =
    (!totalStats.payload?.data ||
      (totalStats.payload.data.total_coins === 0 &&
        totalStats.payload.data.total_transactions === 0 &&
        totalStats.payload.data.total_novels === 0)) &&
    (!novelStats.payload?.data || novelStats.payload.data.length === 0) &&
    (!trendsData.payload?.data || trendsData.payload.data.length === 0);

  if (isAllEmpty) {
    return <EmptyNovelStats isAuthor />;
  }

  return (
    <React.Fragment>
      <NovelOverviewStats
        totalStats={totalStats.payload.data}
        trendsData={trendsData.payload.data}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <NovelTrendsChart trendsData={trendsData.payload.data} />
        </div>
        <div>
          <TopPerformersStats novelStats={novelStats.payload.data} />
        </div>
      </div>

      <div className="mt-6">
        {!novelStats.payload.data ? (
          <EmptyComponent
            subTitle="There are no novels to display statistics for"
            title="No novels found"
          />
        ) : (
          <NovelsStatsTable data={novelStats.payload.data ?? []} />
        )}
      </div>
    </React.Fragment>
  );
}
