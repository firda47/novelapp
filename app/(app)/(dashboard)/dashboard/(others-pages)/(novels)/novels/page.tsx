import DefaultPageLayout from "@/src/layout/DefaultPage";
import { Params, RepositoryParams } from "./repository/page";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { NovelsFilterControls } from "@/src/components/repository/FilterRepository";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { IPagination } from "@/src/types/api";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";
import { Fragment, Suspense } from "react";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import SearchSkeleton from "@/src/components/skeleton/SearchSkeleton";
import ButtonSkeleton from "@/src/components/skeleton/ButtonSkeleton";
import { Separator } from "@/components/ui/separator";
import ListRepositoryClient from "@/src/components/repository/ListRepositoryClient";

export default async function Page({ searchParams }: RepositoryParams) {
  const payload = await searchParams;

  return (
    <Fragment>
      <div className="flex flex-col xl:flex-row w-full dark:border-gray-800  xl:justify-between justify-start items-start xl:items-center gap-4">
        <Suspense fallback={<SearchSkeleton />}>
          <NovelsFilterControls searchParam={payload} isShort={false} />
        </Suspense>
      </div>

      <Separator className="my-4" />
      <div className="flex h-full">
        <Suspense fallback={<ListSkeleton />}>
          <Suspended resolvedParams={payload} />
        </Suspense>
      </div>
    </Fragment>
  );
}
async function Suspended({ resolvedParams }: { resolvedParams?: Params }) {
  const [session] = await Promise.all([getServerSession(authOptions)]);
  if (
    !session?.accessToken ||
    session.user.role === "user" ||
    session.user.role === "creator"
  ) {
    return <ErrorComponent error={"unauthorized"} title="unauthorized" />;
  }

  // Parse query params with defaults
  const page = resolvedParams?.page ? parseInt(resolvedParams.page) : 1;
  const limit = resolvedParams?.limit ? parseInt(resolvedParams.limit) : 10;
  const sort_by = resolvedParams?.sort_by || "created_at";

  // Build filters array
  const filters: any[] = [
    {
      field: "is_short",
      op: "equal",
      value: false,
    },
  ];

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

  const repo = newNovelRepository();
  const resp = await repo.searchNovels(
    cookies(),
    {
      fields: [
        "novel_id",
        "title",
        "submission_status",
        "total_words",
        "created_at",
        "total_chapters",
        "is_published_to_app",
        "pen_name",
        "source_creator_id",
      ],
      fuzzy: false,
      filters,
      title: resolvedParams?.title,
      sort_by,
      scope: "public",
      page,
      limit,
    },
    session,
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
      data={resp.payload.data}
      pageType="novels"
      displayType="external"
      session={session}
      paginations={resp.payload.pagination as IPagination}
      searchParams={resolvedParams ?? {}}
    />
  );
}
