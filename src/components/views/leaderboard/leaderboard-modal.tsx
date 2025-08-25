"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { motion } from "framer-motion";
import { z } from "zod";

import { Session } from "next-auth";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, GripVertical, X, Send } from "lucide-react";
import { LeaderboardShortNovelResponse } from "@/src/lib/dtos/leaderboard-short-novels-dto";
import {
  NovelDetailResponse,
  SearchNovelRequest,
} from "@/src/lib/dtos/novel-dto";
import { UpdateLeaderboardRequestSchema } from "@/src/lib/validations/leaderboard-short-novels-validation";
import { toast } from "sonner";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { searchNovelAction } from "@/src/lib/action/novel-action";
import { updateLeaderboardShortNovelsAction } from "@/src/lib/action/leaderboard-short-novels-action";
import ListSkeleton from "../../skeleton/ListSkeleton";
import { error } from "console";
import Switch from "../../form/switch/Switch";
import { TransitionIcon } from "../../atoms/TransitionIcon";

interface LeaderboardModalProps {
  initialLeaderboard: LeaderboardShortNovelResponse[];
  session: Session;
  onUpdateSuccess?: () => void;
}

const ItemTypes = {
  LEADERBOARD_ITEM: "leaderboard_item",
  SEARCH_RESULT: "search_result",
};

const DraggableLeaderboardItem: React.FC<{
  item: LeaderboardShortNovelResponse;
  index: number;
  moveItem: (fromIndex: number, toIndex: number) => void;
  removeItem: (index: number) => void;
}> = ({ item, index, moveItem, removeItem }) => {
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LEADERBOARD_ITEM,
    item: { index },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ItemTypes.LEADERBOARD_ITEM,
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });
  const refTable = (node: HTMLTableRowElement) => {
    if (node) {
      return drag(drop(node));
    }
  };
  return (
    <TableRow
      // @ts-ignore
      ref={refTable}
      style={{ opacity: isDragging ? 0.5 : 1 }}
      className="cursor-move"
    >
      <TableCell className="font-medium w-10">
        <div className="flex items-center">
          <GripVertical className="h-4 w-4 mr-2 text-muted-foreground" />
          {index + 1}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center space-x-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={item.novel_cover} />
            <AvatarFallback>{item.novel_title.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium leading-none">
              {item.novel_title}
            </p>
            <p className="text-sm text-muted-foreground">
              {item.novel_pen_name}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge
          variant={item.novel_status === "completed" ? "default" : "secondary"}
        >
          {item.novel_status}
        </Badge>
      </TableCell>
      <TableCell className="text-right">{item.novel_total_chapters}</TableCell>
      <TableCell className="text-right w-10">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={(e) => {
            e.stopPropagation();
            removeItem(index);
          }}
        >
          <X className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
};

const SearchResultItem: React.FC<{
  item: NovelDetailResponse;
  onAdd: (item: NovelDetailResponse) => void;
}> = ({ item, onAdd }) => {
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.SEARCH_RESULT,
    item: { item },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  return (
    <TableRow
      // @ts-ignore
      ref={drag}
      style={{ opacity: isDragging ? 0.5 : 1 }}
      className="cursor-pointer"
      onClick={() => onAdd(item)}
    >
      <TableCell>
        <div className="flex items-center space-x-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={item.cover} />
            <AvatarFallback>{item.title.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium leading-none">{item.title}</p>
            <p className="text-sm text-muted-foreground">{item.pen_name}</p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant={item.status === "completed" ? "default" : "secondary"}>
          {item.status}
        </Badge>
      </TableCell>
      <TableCell className="text-right">{item.total_chapters}</TableCell>
      <TableCell className="text-right">
        <Button variant="outline" size="sm">
          Add
        </Button>
      </TableCell>
    </TableRow>
  );
};

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  initialLeaderboard,
  session,
  onUpdateSuccess,
}) => {
  const [open, setOpen] = useState(false);
  const [leaderboard, setLeaderboard] =
    useState<LeaderboardShortNovelResponse[]>(initialLeaderboard);
  const [searchResults, setSearchResults] = useState<NovelDetailResponse[]>([]);
  const [isSearching, startTransition] = React.useTransition();

  const form = useForm({
    resolver: zodResolver(UpdateLeaderboardRequestSchema),
    defaultValues: {
      leaderboards: initialLeaderboard.map((item, index) => ({
        source_novel_id: item.source_novel_id,
        source_user_id: item.source_user_id,
        rank: index + 1,
      })),
      notified: false,
    },
  });

  useEffect(() => {
    if (open) {
      setLeaderboard(initialLeaderboard);
      form.reset({
        leaderboards: initialLeaderboard.map((item, index) => ({
          source_novel_id: item.source_novel_id,
          source_user_id: item.source_user_id,
          rank: index + 1,
        })),
        notified: false,
      });
    }
  }, [open, initialLeaderboard, form]);

  const moveItem = (fromIndex: number, toIndex: number) => {
    const updatedLeaderboard = [...leaderboard];
    const [movedItem] = updatedLeaderboard.splice(fromIndex, 1);
    updatedLeaderboard.splice(toIndex, 0, movedItem);
    setLeaderboard(updatedLeaderboard);

    // Update form values
    form.setValue(
      "leaderboards",
      updatedLeaderboard.map((item, index) => ({
        source_novel_id: item.source_novel_id,
        source_user_id: item.source_user_id,
        rank: index + 1,
      }))
    );
  };

  const removeItem = (index: number) => {
    const updatedLeaderboard = [...leaderboard];
    updatedLeaderboard.splice(index, 1);
    setLeaderboard(updatedLeaderboard);

    // Update form values
    form.setValue(
      "leaderboards",
      updatedLeaderboard.map((item, index) => ({
        source_novel_id: item.source_novel_id,
        source_user_id: item.source_user_id,
        rank: index + 1,
      }))
    );
  };

  const addItem = (item: NovelDetailResponse) => {
    if (leaderboard.length >= 10) {
      toast("Leaderboard full", {
        description: "The leaderboard can only contain 10 novels.",
      });
      return;
    }

    if (leaderboard.some((novel) => novel.source_novel_id === item.novel_id)) {
      toast("Novel already in leaderboard", {
        description: "This novel is already in the leaderboard.",
      });
      return;
    }

    const newItem: LeaderboardShortNovelResponse = {
      source_novel_id: item.novel_id,
      novel_title: item.title,
      novel_cover: item.cover,
      novel_pen_name: item.pen_name,
      novel_status: item.status,
      novel_total_chapters: item.total_chapters,
      source_user_id: item.source_creator_id,
      created_at: item.created_at,
      novel_description: item.description,
      novel_gender_target: item.gender_target,
      updated_by_id: item.source_creator_id,
      rank: leaderboard.length + 1,
      novel_total_words: item.total_words,
      updated_at: new Date().toISOString(),
      // Add other required properties
    };
    // console.log("🚀 ~ addItem ~ newItem:", newItem);

    const updatedLeaderboard = [...leaderboard, newItem];
    setLeaderboard(updatedLeaderboard);

    // Update form values
    form.setValue(
      "leaderboards",
      updatedLeaderboard.map((item, index) => ({
        source_novel_id: item.source_novel_id,
        source_user_id: item.source_user_id,
        rank: index + 1,
      }))
    );
  };

  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }
    startTransition(async () => {
      try {
        const params: SearchNovelRequest = {
          fields: [
            "novel_id",
            "title",
            "submission_status",
            "total_words",
            "created_at",
            "total_chapters",
            "source_creator_id",
            "is_published_to_app",
          ],
          fuzzy: false,
          filters: [
            {
              field: "is_short",
              op: "equal",
              value: true,
            },
          ],
          title: searchTerm,
          scope: "public",
          page: 1,
          limit: 10,
        };
        const resp = await searchNovelAction(params, session);
        startTransition(() => {
          if (resp.status === "success" && resp.payload.data) {
            setSearchResults(resp.payload.data);
          }
        });
      } catch (error) {
        toast("Search failed", {
          description: "Could not search for novels. Please try again.",
        });
      }
    });
  };

  const onSubmit = async (
    data: z.infer<typeof UpdateLeaderboardRequestSchema>
  ) => {
    // console.log("DATA SUBMIT", data);
    try {
      await updateLeaderboardShortNovelsAction(data, session);
      toast("Leaderboard updated successfully", {
        description: "The leaderboard has been successfully updated.",
      });
      onUpdateSuccess && onUpdateSuccess();
      setOpen(false);
    } catch (error) {
      toast("Update failed", {
        description: "Could not update the leaderboard. Please try again.",
      });
    }
  };
  const onError = React.useCallback(
    (
      errors: FieldErrors<{
        leaderboards: {
          source_novel_id: number;
          source_user_id: number;
          rank: number;
        }[];
        notified?: boolean | undefined;
      }>
    ) => {
      // console.log("ERRORS", errors);
      const errorMessages: string[] = [];

      const leaderboardErrors = errors.leaderboards;

      // ✅ Tangani error root (bukan per-entry)
      if (
        leaderboardErrors &&
        "message" in leaderboardErrors &&
        typeof leaderboardErrors.message === "string"
      ) {
        errorMessages.push(leaderboardErrors.message);
      }

      // ✅ Tangani error per-item jika berbentuk array
      if (Array.isArray(leaderboardErrors)) {
        leaderboardErrors.forEach((entryError, index) => {
          if (entryError?.source_user_id) {
            const msg =
              typeof entryError.source_user_id === "object" &&
              "message" in entryError.source_user_id
                ? (entryError.source_user_id.message as string)
                : "Unknown error";
            errorMessages.push(`Error in entry ${index + 1}: ${msg}`);
          }
        });
      }

      if ("message" in errors && typeof errors.message === "string") {
        errorMessages.push(errors.message);
      }

      if (errorMessages.length > 0) {
        toast.error(errorMessages.join(", "));
      }
    },
    []
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Update Leaderboard
        </Button>
      </DialogTrigger>
      <DialogContent className="lg:min-w-[900px] md:min-w-[600px] h-[80vh] flex flex-col mx-auto ">
        <DialogHeader>
          <DialogTitle>Manage Leaderboard</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, (error) => onError(error))}
            className="flex-1 flex flex-col overflow-hidden space-y-4"
          >
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
              {/* Leaderboard Column */}
              <div className="flex flex-col overflow-hidden">
                <h3 className="text-lg font-semibold mb-4">
                  Current Leaderboard
                </h3>
                <div className="flex-1 overflow-auto rounded-lg border">
                  <Table>
                    <TableHeader className="sticky top-0 bg-background">
                      <TableRow>
                        <TableHead className="w-[60px]">Rank</TableHead>
                        <TableHead>Novel</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Chapters</TableHead>
                        <TableHead className="w-[40px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leaderboard.length > 0 ? (
                        <DndProvider backend={HTML5Backend}>
                          {leaderboard.map((item, index) => (
                            <DraggableLeaderboardItem
                              key={item.source_novel_id}
                              item={item}
                              index={index}
                              moveItem={moveItem}
                              removeItem={removeItem}
                            />
                          ))}
                        </DndProvider>
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center">
                            No novels in leaderboard
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Search Column */}
              <div className="flex flex-col overflow-hidden">
                <h3 className="text-lg font-semibold mb-4">Search Novels</h3>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search novels..."
                      className="pl-10"
                      onChange={(e) => handleSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-auto rounded-lg border">
                  {isSearching ? (
                    <ListSkeleton />
                  ) : (
                    <Table>
                      <TableHeader className="sticky top-0 bg-background">
                        <TableRow>
                          <TableHead>Novel</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Chapters</TableHead>
                          <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {isSearching ? (
                          <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                              Searching...
                            </TableCell>
                          </TableRow>
                        ) : searchResults.length > 0 ? (
                          <DndProvider backend={HTML5Backend}>
                            {searchResults.map((item) => (
                              <SearchResultItem
                                key={item.novel_id}
                                item={item}
                                onAdd={addItem}
                              />
                            ))}
                          </DndProvider>
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                              No novels found. Start typing to search.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </div>
            </div>
            <FormField
              control={form.control}
              name="notified"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Enable Notificatation
                    </FormLabel>
                    <FormDescription>
                      Allow users to receive notifications, from your updated
                      leaderboard inside
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      color="gray"
                      defaultChecked={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter className="mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                <TransitionIcon isPending={form.formState.isSubmitting}>
                  <Send className="h-4 w-4 mr-2" />
                </TransitionIcon>
                {form.formState.isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
