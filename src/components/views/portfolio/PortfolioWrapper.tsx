import {
  BookTextIcon,
  CoinsIcon,
  UsersIcon,
  EyeOffIcon,
  BarChartIcon,
  FileTextIcon,
} from "lucide-react";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getPortfolio } from "@/src/lib/services/server/user-service";
import { NovelsStatsTable } from "../../ui/table/novel-statistic-table";
import { DUMMY_PORTFOLIO } from "@/src/constants/seed";
import { RevenueTrendsChart } from "./RevenueTrendChart";
import { StatCard } from "./StatCard";
import { VisibilityIndicator } from "./VisibilityIndicator";
import { EngagementMetrics } from "./EngagmentMetrict";
import { EmptyState } from "../reviewed/EmptyComponent";
import { EmptyStatsState } from "../user-statistic/EmptyStatsState";
import { PeriodIndicator } from "./PeriodIndicator";
import { TopPerformersCard } from "./TopPerformCards";
import { getPortfolioAction } from "@/src/lib/action/user-action";

// Dynamic imports for better performance

export default async function PortfolioStatisticsPage({
  params,
}: {
  params: Promise<{
    userID: number;
  }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  if (isNaN(resolvedParams.userID)) {
    <ErrorComponent
      title="Whoops"
      error={"Cannot Found Page you are looking for"}
    />;
  }
  if (!session || !session.accessToken || !session.user.user_id) {
    return (
      <p className="text-red-500">You must be logged in to access this page.</p>
    );
  }

  const portfolioResp = await getPortfolioAction(
    session,
    resolvedParams.userID,
    session.user.user_id
  );
  const portfolio = portfolioResp.payload.data;
  // console.log("🚀 ~ getPortfolioAction:", portfolioResp);

  if (!portfolio) {
    return (
      <EmptyStatsState
        title="Portfolio Unavailable"
        description="This portfolio could not be loaded or does not exist"
        icon={FileTextIcon}
      />
    );
  }

  const {
    display_name,
    total_statistics,
    novel_statistics = [],
    top_novels = [],
    team,
    revenue_visibility,
  } = portfolio;

  // TODO: Calculate growth metrics (you would replace with actual calculations)
  const growthMetrics = {
    coins: 12.5,
    novels: 5.2,
    transactions: 8.7,
  };
  const periodStart = new Date();
  periodStart.setDate(periodStart.getDate() - 30);
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            {display_name}'s Writing Portfolio
          </h1>
          {team && (
            <div className="mt-1 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <UsersIcon className="h-4 w-4" />
              <span>Team {team.team_name}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <VisibilityIndicator visibility={revenue_visibility} />
          <PeriodIndicator start={periodStart} end={new Date().toISOString()} />
        </div>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <StatCard
          title="Total Coins Earned"
          value={total_statistics?.total_coins}
          change={growthMetrics.coins}
          icon={CoinsIcon}
          visibility={revenue_visibility}
        />

        <StatCard
          title="Novels Published"
          value={total_statistics?.total_novels}
          change={growthMetrics.novels}
          icon={BookTextIcon}
        />

        <StatCard
          title="Total Transactions"
          value={total_statistics?.total_transactions}
          change={growthMetrics.transactions}
          icon={BarChartIcon}
          visibility={revenue_visibility}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {revenue_visibility === "none" ? (
            <EmptyStatsState
              title="Revenue Analytics Hidden"
              description={`${display_name} has chosen to keep revenue details private`}
              icon={EyeOffIcon}
            />
          ) : (
            <RevenueTrendsChart
              novels={novel_statistics}
              visibility={revenue_visibility}
            />
          )}
        </div>

        <div className="space-y-6">
          {top_novels.length > 0 ? (
            <TopPerformersCard
              novels={top_novels}
              visibility={revenue_visibility}
            />
          ) : (
            <EmptyStatsState
              title="No Top Performers"
              description="No novel performance data available"
              icon={BookTextIcon}
            />
          )}

          <EngagementMetrics novels={novel_statistics} />
        </div>
      </div>

      <div className="mt-6">
        {novel_statistics.length > 0 ? (
          <NovelsStatsTable data={novel_statistics} />
        ) : (
          <EmptyState
            title="No Novel Statistics"
            description="No detailed novel data available for this period"
          />
        )}
      </div>
    </div>
  );
}
