"use client";

import { Fragment, memo, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Filter, Loader, RotateCw } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePathname, useRouter } from "next/navigation";
import { Params } from "@/app/(app)/(dashboard)/dashboard/(others-pages)/(novels)/novels/repository/page";

interface NovelsFilterControlsProps {
  searchParam?: Params;
  isShort?: boolean;
}

export const NovelsFilterControls = memo(
  ({ searchParam, isShort }: NovelsFilterControlsProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();
    const onFilterChange = (newParams: Record<string, string>) => {
      const params = searchParam && new URLSearchParams(searchParam);

      Object.entries(newParams).forEach(([key, value]) => {
        if (value) {
          params?.set(key, value);
        } else {
          params?.delete(key);
        }
      });

      startTransition(() => {
        router.replace(`${pathname}?${params?.toString()}`);
      });
    };

    const form = useForm({
      defaultValues: {
        title: searchParam?.title || "",
        submission_status: searchParam?.submission_status || "",
        is_published_to_app: searchParam?.is_published_to_app || "",
        total_words_min: searchParam?.total_words_min || "",
        total_words_max: searchParam?.total_words_max || "",
        total_chapters_min: searchParam?.total_chapters_min || "",
        total_chapters_max: searchParam?.total_chapters_max || "",
        sort_by: searchParam?.sort_by || "created_at",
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
      <div className="flex items-center gap-4">
        {/* Search input always visible */}
        <div className="flex-1">
          <Input
            id="title"
            placeholder="Search novels..."
            {...form.register("title")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />
        </div>

        {/* Filter controls in popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 max-h-[80vh] overflow-y-auto">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-4">
                {!isShort && (
                  <Fragment>
                    <div>
                      <Label htmlFor="submission_status">
                        Submission Status
                      </Label>
                      <Select
                        onValueChange={(value) =>
                          form.setValue("submission_status", value)
                        }
                        value={form.watch("submission_status")}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All Submission Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="All Submission Statuses">
                            All statuses
                          </SelectItem>
                          <SelectItem value="in_review">Reviewing</SelectItem>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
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
                  </Fragment>
                )}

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
                      <SelectItem value="created_at_desc">
                        Oldest First
                      </SelectItem>
                      <SelectItem value="created_at">Newest First</SelectItem>
                      <SelectItem value="bookmarks_count_desc">
                        Most Bookmarks
                      </SelectItem>
                      <SelectItem value="total_views_desc">
                        Most Views
                      </SelectItem>
                      <SelectItem value="total_comments_desc">
                        Most Comments
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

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
                  {isPending ? (
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Filter className="h-4 w-4" />
                  )}
                  Apply Filters
                </Button>
              </div>
            </form>
          </PopoverContent>
        </Popover>
      </div>
    );
  }
);
