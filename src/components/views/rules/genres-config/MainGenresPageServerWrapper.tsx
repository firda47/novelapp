import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { getGenres } from "@/src/lib/services/server/novel-service";
import {
  GenreResponse,
  GetGenresPaginatedRequest,
  MainGenres,
} from "@/src/lib/dtos/novel-dto";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import { GenreSearchParams } from "@/src/types";
import { GetGenresPaginatedRequestSchema } from "@/src/lib/validations/novel-validation";
import { IPagination } from "@/src/types/api";
import MainGenresPageClient from "../MainGenresPageClient";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";

function parseGenreSearchParams(
  query: Record<string, string>
): GenreSearchParams {
  const pageNumber = Number(query.page);
  const limitNumber = Number(query.limit);
  return {
    name: query.name || undefined,
    gender: ["male", "female", "neutral"].includes(query.gender || "")
      ? (query.gender as GenreSearchParams["gender"])
      : undefined,
    country_code: query.country_code || undefined,
    sort_by: ["name", "gender", "country_code"].includes(query.sort_by || "")
      ? (query.sort_by as GenreSearchParams["sort_by"])
      : "name",
    sort_order: ["asc", "desc"].includes(query.sort_order || "")
      ? (query.sort_order as GenreSearchParams["sort_order"])
      : "asc",
    page: !Number.isNaN(pageNumber) && pageNumber > 0 ? pageNumber : 1,
    limit: !Number.isNaN(limitNumber) && limitNumber > 0 ? limitNumber : 10,
  };
}
export default async function MainGenresPageServerWrapper({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  const isUserOrCreator =
    session?.user?.role === "user" || session?.user?.role === "creator";
  if (isUserOrCreator) {
    return (
      <ErrorComponent
        error={"Unauthorize"}
        title={"doe'st noth have an acces"}
      />
    );
  }

  const filter = parseGenreSearchParams(searchParams);
  const repo = newNovelRepository();
  // @ts-ignore
  const response = await repo.getMainGenresPaginated(
    cookies(),
    {
      ...filter,
      page: filter.page ?? 1,
      limit: filter.limit ?? 10,
    },
    session
  );

  // console.log("🚀 ~ response:", response);

  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  return (
    <MainGenresPageClient
      initialGenres={response.payload.data || ([] as MainGenres[])}
      session={session}
      searchParams={searchParams}
      paginations={response.payload.pagination as IPagination}
    />
  );
}
