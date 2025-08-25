// app/dashboard/settings/follow-social/page.tsx
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import { getFollowSocialMediaConfigAction } from "@/src/lib/action/app-config-action";
import { FollowSocialConfigClient } from "@/src/components/views/rules/display-conf/FollowSocialConfigClient";

export default function FollowSocialMediaConfigPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <FollowSocialMediaConfigServerWrapper />
    </Suspense>
  );
}

async function FollowSocialMediaConfigServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  if (session.user.role === "user") {
    return (
      <ErrorComponent error={"Unauthorized"} title={"You don't have access"} />
    );
  }

  const response = await getFollowSocialMediaConfigAction(session);
  if (response.status_code !== 200 || !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors?.[0] || "Unknown Error"}
        title={response.message}
      />
    );
  }

  return (
    <FollowSocialConfigClient
      session={session}
      initialConfig={response.payload.data}
    />
  );
}
