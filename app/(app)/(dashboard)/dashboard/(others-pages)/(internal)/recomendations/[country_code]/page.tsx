import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import { DashboardCardSkeleton } from "@/src/components/skeleton/MounthlyTarget";
import { NovelPreferenceSkeleton } from "@/src/components/skeleton/NovelPreferncesSkeleton";
import {
  NovelOverviewStatsSkeleton,
  NovelTrendsChartSkeleton,
  TopPerformersStatsSkeleton,
} from "@/src/components/skeleton/StatsSkeleton";
import NovelManagementPage from "@/src/components/views/recomendations/page";
import { getSelectedNovelsAction } from "@/src/lib/action/selected-noel-action";
import { getServerSession } from "next-auth";
import React from "react";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ country_code: "en" | "id" }>;
}) {
  return (
    <Suspense fallback={<NovelPreferenceSkeleton />}>
      <Suspended params={await params} />
    </Suspense>
  );
}

async function Suspended({
  params,
}: {
  params: { country_code: "en" | "id" };
}) {
  if (!params || !["id", "en"].includes(params.country_code)) {
    return (
      <ErrorComponent
        error={"Whoops Cannot find this page"}
        title="Cannot Found what you are looking for"
      />
    );
  }
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken)
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  const resp = await getSelectedNovelsAction(
    {
      country_code: params.country_code,
      limit: 100,
      page: 1,
    },
    session
  );
  if (resp.status !== "success")
    return (
      <ErrorComponent error={resp.payload.errors[0]} title={resp.message} />
    );

  return (
    <NovelManagementPage
      country_code={params.country_code}
      novelsInit={resp.payload.data!}
      session={session}
    />
  );
}
