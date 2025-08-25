import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import SearchSkeleton from "@/src/components/skeleton/SearchSkeleton";
import { GenreFilterControls } from "@/src/components/views/rules/genres-config/GenresFilter";
import MainGenresPageServerWrapper from "@/src/components/views/rules/genres-config/MainGenresPageServerWrapper";
import GenresPageServerWrapper from "@/src/components/views/rules/GenresPageServerWrapper";
import React, { Fragment, Suspense } from "react";

type Props = {
  searchParams: Promise<Record<string, string>>;
};

const Page = async ({ searchParams }: Props) => {
  const payload = await searchParams;
  return (
    <div className="flex flex-col spacec-y-2 mt-2">
      <div className="flex flex-col xl:flex-row w-full dark:border-gray-800  xl:justify-between justify-start items-start xl:items-center gap-4">
        <Suspense fallback={<SearchSkeleton />}>
          <GenreFilterControls searchParams={payload} />
        </Suspense>
      </div>
      <Suspense fallback={<ListSkeleton />}>
        <MainGenresPageServerWrapper searchParams={payload} />
      </Suspense>
    </div>
  );
};
export default Page;
