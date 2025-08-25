import { Separator } from "@/components/ui/separator";
import PageBreadcrumb from "@/src/components/common/PageBreadCrumb";

import { Suspense } from "react";

import ListSkeleton from "@/src/components/skeleton/ListSkeleton";

import ListRepository from "@/src/components/repository/ListRepository";
import ButtonSkeleton from "@/src/components/skeleton/ButtonSkeleton";
import CreateNovelRepository from "@/src/components/repository/WrapperCreateRepository";
import { RepositoryProvider } from "@/src/context/RepositoryContext";
import { NovelsFilterControls } from "@/src/components/repository/FilterRepository";
import SearchSkeleton from "@/src/components/skeleton/SearchSkeleton";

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

export default async function MyProjecets({ searchParams }: RepositoryParams) {
  const payload = await searchParams;

  return (
    <div className="overflow-hidden">
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <RepositoryProvider initialRepositorys={[]}>
          <div className="flex flex-col xl:flex-row w-full dark:border-gray-800  xl:justify-between justify-start items-start xl:items-center gap-4">
            {/* <h3 className="bg-transparent font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
              All Available Projects
            </h3> */}

            <Suspense fallback={<SearchSkeleton />}>
              <NovelsFilterControls searchParam={payload} />
            </Suspense>
            <Suspense fallback={<ButtonSkeleton size="md" />}>
              <CreateNovelRepository />
            </Suspense>
          </div>

          <Separator className="my-4" />
          <div className="flex h-full">
            <Suspense fallback={<ListSkeleton />}>
              <ListRepository resolvedParams={payload} />
            </Suspense>
          </div>
        </RepositoryProvider>
      </div>
    </div>
  );
}
