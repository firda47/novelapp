import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { EmptyLeaderboard } from "@/src/components/place-holder/EmptyLeaderboard";
import { LeaderboardSkeleton } from "@/src/components/skeleton/leaderboard-skeleton";
import LeaderboardClient from "@/src/components/views/leaderboard/LeaderboardClient";
import { getLeaderboardShortNovelsAction } from "@/src/lib/action/leaderboard-short-novels-action";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="container mx-auto py-8">
      <Suspense fallback={<LeaderboardSkeleton />}>
        <LeaderboardWrapper />
      </Suspense>
    </div>
  );
}

async function LeaderboardWrapper() {
  const session = await getServerSession(authOptions);

  if (!session || !session.accessToken) {
    return <ErrorComponent title="Unauthorized" error={"unauthorized"} />;
  }
  const resp = await getLeaderboardShortNovelsAction();

  if (resp.status_code !== 200 || !resp.payload.data) {
    return (
      <ErrorComponent error={resp.payload.errors[0]} title={resp.message} />
    );
  }
  if (!resp.payload.data.length) return <EmptyLeaderboard isAuthor={false} />;
  return <LeaderboardClient novels={resp.payload.data} session={session} />;
}
