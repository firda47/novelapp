import ErrorComponent from "../atoms/ErrorComponent";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import { IPagination } from "@/src/types/api";
import { Params } from "@/app/(app)/(dashboard)/dashboard/(others-pages)/(novels)/novels/repository/page";
import ListRepositoryClient from "./ListRepositoryClient";

export default async function ListRepository({
  resolvedParams,
}: {
  resolvedParams?: Params;
}) {
  const [session] = await Promise.all([getServerSession(authOptions)]);
  if (!session?.accessToken) {
    return <ErrorComponent error={"unauthorized"} title="unauthorized" />;
  }

  // Parse query params with defaults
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
      ],
      fuzzy: false,
      filters,
      title: resolvedParams?.title,
      sort_by,
      scope: "is_self",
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
  // console.log("NILAIDARI LIST", resp.payload.data);
  return (
    <ListRepositoryClient
      displayType="internal"
      data={resp.payload.data}
      pageType="novels"
      session={session}
      paginations={resp.payload.pagination as IPagination}
      searchParams={resolvedParams ?? {}}
    />
  );
}
