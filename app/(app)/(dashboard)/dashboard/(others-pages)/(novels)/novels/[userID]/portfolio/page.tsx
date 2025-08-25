import { WritingPortfolioSkeleton } from "@/src/components/skeleton/PortfolioPageSkeleton";
import PortfolioStatisticsPage from "@/src/components/views/portfolio/PortfolioWrapper";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import { Suspense } from "react";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ userID: number }>;
}) {
  {
    return (
      <Suspense fallback={<WritingPortfolioSkeleton />}>
        <PortfolioStatisticsPage params={params} />
      </Suspense>
    );
  }
}
