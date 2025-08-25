// app/dashboard/settings/rewarded-ads/page.tsx
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import { getRewardedAdsConfigAction } from "@/src/lib/action/app-config-action";
import { RewardedAdsConfigClient } from "@/src/components/views/rules/display-conf/RewardsAdsConfigClient";

export default function RewardedAdsConfigPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <RewardedAdsConfigServerWrapper />
    </Suspense>
  );
}

async function RewardedAdsConfigServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  if (session.user.role === "user") {
    return (
      <ErrorComponent error={"Unauthorized"} title={"You don't have access"} />
    );
  }

  const response = await getRewardedAdsConfigAction(session);
  if (response.status_code !== 200 || !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors?.[0] || "Unknown Error"}
        title={response.message}
      />
    );
  }

  return (
    <RewardedAdsConfigClient
      session={session}
      initialConfig={response.payload.data}
    />
  );
}
