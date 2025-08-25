"use client";

import { Params } from "@/app/(app)/(dashboard)/dashboard/(others-pages)/(novels)/novels/repository/page";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { SessionProps } from "@/src/types";
import { IPagination } from "@/src/types/api";
import { DataTable } from "../ui/table/data-table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { RotateCw, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { usePathname, useRouter } from "next/navigation";
import { memo, useEffect, useState, useTransition } from "react";
import { useRepositorys } from "@/src/context/RepositoryContext";
import ListSkeleton from "../skeleton/ListSkeleton";
import { ShortNovels } from "../ui/table/short-novels-table";

type ListRepositoryClientProps = SessionProps & {
  data: NovelDetailResponse[];
  paginations: IPagination;
  searchParams?: Params;
  pageType: "novels" | "short_novels";
  displayType: "internal" | "external";
};

export default function ListRepositoryClient({
  data,
  paginations,
  searchParams,
  session,
  pageType,
  displayType,
}: ListRepositoryClientProps) {
  const { setRepositorys, repositorys } = useRepositorys();

  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const updateSearchParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  };

  const handlePageChange = (page: number) => {
    updateSearchParams({ page: page.toString() });
  };

  useEffect(() => {
    setRepositorys(data);
  }, [data]);
  return (
    <div className="flex flex-col space-y-2 w-full">
      {isPending ? (
        <ListSkeleton />
      ) : (
        <>
          {pageType === "novels" ? (
            <DataTable
              data={repositorys ?? []}
              session={session}
              displayType={displayType}
            />
          ) : (
            <ShortNovels data={repositorys ?? []} />
          )}
        </>
      )}

      {paginations && (
        <div className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 border-t">
          <NovelsPagination
            pagination={paginations}
            currentPage={parseInt(searchParams?.page || "1")}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}

interface NovelsFilterControlsProps {
  searchParams?: Record<string, string>;
  onFilterChange: (params: Record<string, string>) => void;
}

export const NovelsFilterControls = memo(
  ({ searchParams, onFilterChange }: NovelsFilterControlsProps) => {
    const form = useForm({
      defaultValues: {
        title: searchParams?.title || "",
        submission_status: searchParams?.submission_status || "",
        is_published_to_app: searchParams?.is_published_to_app || "",
        total_words_min: searchParams?.total_words_min || "",
        total_words_max: searchParams?.total_words_max || "",
        total_chapters_min: searchParams?.total_chapters_min || "",
        total_chapters_max: searchParams?.total_chapters_max || "",
        sort_by: searchParams?.sort_by || "created_at",
      },
    });

    const handleSubmit = form.handleSubmit((values) => {
      onFilterChange({
        ...values,
        page: "1",
      });
    });

    const handleReset = () => {
      form.reset({
        title: "",
        submission_status: "",
        is_published_to_app: "",
        total_words_min: "",
        total_words_max: "",
        total_chapters_min: "",
        total_chapters_max: "",
        sort_by: "created_at",
      });
      onFilterChange({
        title: "",
        submission_status: "",
        is_published_to_app: "",
        total_words_min: "",
        total_words_max: "",
        total_chapters_min: "",
        total_chapters_max: "",
        sort_by: "created_at",
        page: "1",
      });
    };

    return (
      <div className="flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <Label htmlFor="title">Search by Title</Label>
              <Input
                id="title"
                placeholder="Search novels..."
                {...form.register("title")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              <div>
                <Label htmlFor="submission_status">Submission Status</Label>
                <Select
                  onValueChange={(value) =>
                    form.setValue("submission_status", value)
                  }
                  value={form.watch("submission_status")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Statuses">All statuses</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="is_published_to_app">Published</Label>
                <Select
                  onValueChange={(value) =>
                    form.setValue("is_published_to_app", value)
                  }
                  value={form.watch("is_published_to_app")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="true">Published</SelectItem>
                    <SelectItem value="false">Not Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="sort_by">Sort By</Label>
                <Select
                  onValueChange={(value) => form.setValue("sort_by", value)}
                  value={form.watch("sort_by")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="created_at">Oldest First</SelectItem>
                    <SelectItem value="created_at_desc">
                      Newest First
                    </SelectItem>
                    <SelectItem value="bookmarks_count_desc">
                      Most Bookmarks
                    </SelectItem>
                    <SelectItem value="total_views_desc">Most Views</SelectItem>
                    <SelectItem value="total_comments_desc">
                      Most Comments
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="total_words_min">Min Words</Label>
                <Input
                  id="total_words_min"
                  type="number"
                  min="0"
                  placeholder="Min"
                  {...form.register("total_words_min")}
                />
              </div>
              <div>
                <Label htmlFor="total_words_max">Max Words</Label>
                <Input
                  id="total_words_max"
                  type="number"
                  min="0"
                  placeholder="Max"
                  {...form.register("total_words_max")}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="total_chapters_min">Min Chapters</Label>
                <Input
                  id="total_chapters_min"
                  type="number"
                  min="0"
                  placeholder="Min"
                  {...form.register("total_chapters_min")}
                />
              </div>
              <div>
                <Label htmlFor="total_chapters_max">Max Chapters</Label>
                <Input
                  id="total_chapters_max"
                  type="number"
                  min="0"
                  placeholder="Max"
                  {...form.register("total_chapters_max")}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="gap-2"
            >
              <RotateCw className="h-4 w-4" />
              Reset
            </Button>
            <Button type="submit" className="gap-2">
              <Filter className="h-4 w-4" />
              Apply Filters
            </Button>
          </div>
        </form>
      </div>
    );
  }
);
interface NovelsPaginationProps {
  pagination: IPagination;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const NovelsPagination = memo(
  ({ pagination, currentPage, onPageChange }: NovelsPaginationProps) => {
    const totalPages = pagination.total_pages;
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage > 1) onPageChange(currentPage - 1);
              }}
              isActive={currentPage > 1}
            />
          </PaginationItem>

          {startPage > 1 && (
            <PaginationItem>
              <PaginationLink
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(1);
                }}
              >
                1
              </PaginationLink>
            </PaginationItem>
          )}

          {startPage > 2 && (
            <PaginationItem>
              <span className="px-4">...</span>
            </PaginationItem>
          )}

          {Array.from({ length: endPage - startPage + 1 }, (_, i) => (
            <PaginationItem key={startPage + i}>
              <PaginationLink
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(startPage + i);
                }}
                isActive={currentPage === startPage + i}
              >
                {startPage + i}
              </PaginationLink>
            </PaginationItem>
          ))}

          {endPage < totalPages - 1 && (
            <PaginationItem>
              <span className="px-4">...</span>
            </PaginationItem>
          )}

          {endPage < totalPages && (
            <PaginationItem>
              <PaginationLink
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(totalPages);
                }}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          )}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage < totalPages) onPageChange(currentPage + 1);
              }}
              isActive={currentPage < totalPages}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
);
