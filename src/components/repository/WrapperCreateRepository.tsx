import ErrorComponent from "../atoms/ErrorComponent";

import CreateNovelForm from "./CreateRepostiroy";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";

export default async function WrapperCreateRepository() {
  const session = await getServerSession(authOptions);
  if (!session || session.error === "Session expired, please log in again") {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  const repo = newNovelRepository();
  const ck = cookies();
  const [genresResponse, getMainGenres] = await Promise.all([
    repo.getGenres(ck, { page: 1, limit: 100 }, session),
    repo.getMainGenres(ck),
  ]);

  if (genresResponse.status !== "success" || !genresResponse.payload.data) {
    return (
      <ErrorComponent
        error={genresResponse.payload.errors[0]}
        title={genresResponse.message}
      />
    );
  }
  if (getMainGenres.status !== "success" || !genresResponse.payload.data) {
    return (
      <ErrorComponent
        error={genresResponse.payload.errors[0]}
        title={genresResponse.message}
      />
    );
  }

  return (
    <CreateNovelForm
      genres={genresResponse.payload.data}
      mainGenres={getMainGenres.payload.data ?? []}
      data={session}
    />
  );
}
