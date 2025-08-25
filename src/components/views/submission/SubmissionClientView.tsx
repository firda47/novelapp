"use client";

import { useState, useEffect, ChangeEventHandler, ChangeEvent } from "react";
import { NovelSubmissionCard } from "./SubmissionCard";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { useDebounce } from "@/src/hooks/useDebounce";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

type SortOption =
  | "title"
  | "created_at"
  | "total_words"
  | "total_chapters"
  | "updated_at"
  | "none";
type SortOrder = "asc" | "desc";

export default function SubmissionClientView({
  initialNovels,
  emptyState,
  userID,
}: {
  initialNovels: NovelDetailResponse[];
  emptyState: { title: string; description: string };
  userID: number;
}) {
  const { debounce } = useDebounce();

  const [novels, setNovels] = useState<NovelDetailResponse[]>(initialNovels);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("none");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [genreFilter, setGenreFilter] = useState<string>("all");

  // Get all unique genres from novels

  useEffect(() => {
    let filteredNovels = [...initialNovels];

    // Apply search filter
    if (searchTerm) {
      filteredNovels = filteredNovels.filter((novel) =>
        novel.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    filteredNovels.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "created_at":
          comparison =
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
        case "updated_at":
          if (a.updated_at && b.updated_at) {
            comparison =
              new Date(a.updated_at).getTime() -
              new Date(b.updated_at).getTime();
          } else {
            comparison = a.title.localeCompare(b.title);
          }
          break;
        case "total_words":
          comparison = a.total_words - b.total_words;
          break;
        case "total_chapters":
          comparison = a.total_chapters - b.total_chapters;
          break;
        default:
          comparison = 0;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    setNovels(filteredNovels);
  }, [initialNovels, searchTerm, sortBy, sortOrder, genreFilter]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const debounceSearch = debounce(
    (event: ChangeEvent<HTMLInputElement>) => setSearchTerm(event.target.value),
    500
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full">
          {/* Search Input */}
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search by title..."
              onChange={debounceSearch}
              className="w-full"
            />
          </div>

          {/* Sort Options */}
          <div className="flex gap-2 items-center">
            <Select
              value={sortBy}
              onValueChange={(val) => setSortBy(val as SortOption)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="created_at">Date Created</SelectItem>
                <SelectItem value="updated_at">Last Updated</SelectItem>
                <SelectItem value="total_words">Word Count</SelectItem>
                <SelectItem value="total_chapters">Chapter Count</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={toggleSortOrder} size="icon">
              {sortOrder === "asc" ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      {novels.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:gap-2 ">
          {novels.map((novel) => (
            <NovelSubmissionCard
              key={novel.novel_id}
              novel={novel}
              userID={userID}
            />
          ))}
        </div>
      ) : (
        <PlaceHolderEmpytList
          title={emptyState.title}
          description={emptyState.description}
        />
      )}
    </div>
  );
}
