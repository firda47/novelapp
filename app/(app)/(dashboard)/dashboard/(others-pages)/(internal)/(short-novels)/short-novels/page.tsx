import { Separator } from "@/components/ui/separator";

import { Fragment, Suspense } from "react";
export type NovelStatus = "active" | "archived" | "deleted";

import ListSkeleton from "@/src/components/skeleton/ListSkeleton";

import ButtonSkeleton from "@/src/components/skeleton/ButtonSkeleton";
import { NovelsFilterControls } from "@/src/components/repository/FilterRepository";
import SearchSkeleton from "@/src/components/skeleton/SearchSkeleton";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import ListRepositoryClient from "@/src/components/repository/ListRepositoryClient";
import { IPagination } from "@/src/types/api";
import { getLeaderboardShortNovelsAction } from "@/src/lib/action/leaderboard-short-novels-action";
import { LeaderboardModal } from "@/src/components/views/leaderboard/leaderboard-modal";

export type Params = {
  page?: string;
  limit?: string;
  sort_by?: any;
  title?: string;
  submission_status?: string;
  is_published_to_app?: string;
  total_words_min?: string;
  total_words_max?: string;
  total_chapters_min?: string;
  total_chapters_max?: string;
};
export type RepositoryParams = {
  searchParams?: Promise<Params>;
};

export default async function ShortNovels({ searchParams }: RepositoryParams) {
  const payload = await searchParams;

  return (
    <Fragment>
      <div className="flex flex-col xl:flex-row w-full dark:border-gray-800  xl:justify-between justify-start items-start xl:items-center gap-4">
        <Suspense fallback={<SearchSkeleton />}>
          <NovelsFilterControls searchParam={payload} isShort />
        </Suspense>

        <Suspense fallback={<ButtonSkeleton size="md" />}>
          <LeaderboardShortNovels />
        </Suspense>
      </div>

      <Separator className="my-4" />
      <div className="flex h-full">
        <Suspense fallback={<ListSkeleton />}>
          <ShortNovelWrapper resolvedParams={payload} />
        </Suspense>
      </div>
    </Fragment>
  );
}

async function LeaderboardShortNovels() {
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

  return (
    <LeaderboardModal
      initialLeaderboard={resp.payload.data ?? []}
      session={session}
    />
  );
}
async function ShortNovelWrapper({
  resolvedParams,
}: {
  resolvedParams?: Params;
}) {
  const [sessions] = await Promise.all([getServerSession(authOptions)]);

  if (
    !sessions ||
    !sessions?.user.user_id ||
    (sessions.user.role !== "admin" && sessions.user.role !== "official")
  ) {
    {
      return <ErrorComponent error={"unauthorized"} title={"Unauthorized"} />;
    }
  }

  const page = resolvedParams?.page ? parseInt(resolvedParams.page) : 1;
  const limit = resolvedParams?.limit ? parseInt(resolvedParams.limit) : 10;
  const sort_by = resolvedParams?.sort_by || "created_at";

  // Build filters array
  const filters: any[] = [];

  if (resolvedParams?.is_published_to_app) {
    filters.push({
      field: "is_published_to_app",
      op: "equal",
      value: resolvedParams.is_published_to_app === "true",
    });
  }

  if (resolvedParams?.total_words_min) {
    filters.push({
      field: "total_words",
      op: "gte",
      value: parseInt(resolvedParams.total_words_min),
    });
  }

  if (resolvedParams?.total_words_max) {
    filters.push({
      field: "total_words",
      op: "lte",
      value: parseInt(resolvedParams.total_words_max),
    });
  }

  if (resolvedParams?.total_chapters_min) {
    filters.push({
      field: "total_chapters",
      op: "gte",
      value: parseInt(resolvedParams.total_chapters_min),
    });
  }

  if (resolvedParams?.total_chapters_max) {
    filters.push({
      field: "total_chapters",
      op: "lte",
      value: parseInt(resolvedParams.total_chapters_max),
    });
  }

  filters.push({
    field: "is_short",
    op: "equal",
    value: true,
  });
  const repo = newNovelRepository();
  const resp = await repo.searchNovels(
    cookies(),
    {
      fields: [
        "novel_id",
        "title",
        "source_creator_id",
        "total_words",
        "created_at",
        "total_chapters",
        "is_published_to_app",
      ],
      fuzzy: !!resolvedParams?.title,
      filters,
      title: resolvedParams?.title,
      sort_by,
      scope: "public",
      page,
      limit,
    },
    sessions,
    "default",
    [`novels-self`]
  );

  if (resp.status_code !== 200 || !resp.payload.data) {
    return (
      <ErrorComponent
        error={resp.payload.errors?.[0]?.message || resp.message}
        title="Failed to fetch novels"
      />
    );
  }
  return (
    <ListRepositoryClient
      displayType="external"
      pageType="short_novels"
      data={resp.payload.data}
      session={sessions}
      paginations={resp.payload.pagination as IPagination}
      searchParams={resolvedParams ?? {}}
    />
  );
}
