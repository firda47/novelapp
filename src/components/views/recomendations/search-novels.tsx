"use client";
import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, ChevronDown, Check, SearchIcon } from "lucide-react";

// Shadcn components
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
} from "@/components/ui/command";
import { useDebounce } from "@/src/hooks/useDebounce";
import { searchNovelsClient } from "@/src/lib/config/supabase/modules/client/novel-client-module";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import {
  CategorySelectedNovel,
  CategorySelectedNovelSchema,
} from "@/src/lib/validations/selected-novel-validation";
import { ResponsiveButton } from "../../atoms/responsive-button";
import { start } from "repl";

const FormSchema = z.object({
  searchTerm: z.string().min(1, "Search term is required"),
  category: CategorySelectedNovelSchema,
});

export function AddNovelDialog({
  handleAddNovel,
  country_code,
}: {
  handleAddNovel: (
    novel: NovelDetailResponse,
    category: CategorySelectedNovel
  ) => Promise<void>;
  country_code: "en" | "id";
}) {
  const { debounce } = useDebounce();
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<NovelDetailResponse[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedNovel, setSelectedNovel] =
    useState<NovelDetailResponse | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<CategorySelectedNovel>("home_popular");

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      searchTerm: "",
      category: "home_recommendation",
    },
  });

  // Debounced search function for onChange
  const debouncedSearch = debounce(async (term: string) => {
    if (!term.trim()) {
      setSearchResults([]);
      return;
    }

    startTransition(async () => {
      try {
        const { data, error } = await searchNovelsClient(
          term,
          false,
          ["novel_id", "title", "pen_name", "cover", "description"],
          [
            {
              field: "submission_status",
              op: "equal",
              value: "approved",
            },
            {
              field: "is_published_to_app",
              op: "equal",
              value: true,
            },
            {
              field: "country_code",
              op: "equal",
              value: country_code,
            },
          ],
          "title",
          "public",
          1,
          10,
          null
        );

        startTransition(() => {
          setSearchResults(data?.novels || []);
        });
      } catch (error) {
        console.error("Search failed:", error);
        setSearchResults([]);
      }
    });
  }, 300);

  // Manual search function for onSubmit
  const manualSearch = (term: string) => {
    startTransition(async () => {
      try {
        const { data } = await searchNovelsClient(
          term,
          true,
          ["novel_id", "title", "pen_name", "cover", "synopsis"],
          [
            {
              field: "is_published_to_app",
              op: "equal",
              value: true,
            },
            {
              field: "country_code",
              op: "equal",
              value: country_code,
            },
          ],
          "title",
          "public",
          1,
          10,
          null
        );
        startTransition(() => {
          setSearchResults(data?.novels || []);
        });
      } catch (error) {
        console.error("Search failed:", error);
        setSearchResults([]);
      }
    });
  };

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    startTransition(async () => {
      await manualSearch(data.searchTerm);
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    form.setValue("searchTerm", value);
    debouncedSearch(value);
  };

  const handleAdd = async (
    novel: NovelDetailResponse,
    category: CategorySelectedNovel
  ) => {
    setSelectedNovel(novel);
    setSelectedCategory(category);
    startTransition(async () => {
      await handleAddNovel(novel, category);
    });
  };

  const handleBulkAdd = async () => {
    if (!selectedNovel) return;
    startTransition(async () => {
      await handleAddNovel(selectedNovel, form.getValues("category"));
    });
  };

  return (
    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
      <DialogTrigger asChild>
        <ResponsiveButton
          icon={<Plus size={16} />}
          hoverContent={
            <div className="space-y-2">
              <h4 className="font-semibold">Add New Novel</h4>
              <p className="text-sm text-muted-foreground">
                Search and add novels to featured sections
              </p>
            </div>
          }
          variant="default"
          size="sm"
        >
          Add Novel
        </ResponsiveButton>
      </DialogTrigger>
      <DialogContent className="max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus size={20} />
            <span>Add Novel to Featured Sections</span>
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex gap-2">
              <FormField
                control={form.control}
                name="searchTerm"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder="Search novels by title, author, or tags..."
                          {...field}
                          onChange={handleInputChange}
                          className="pr-10"
                        />
                        {isPending && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? "Searching..." : "Search"}
              </Button>
            </div>

            {selectedNovel && (
              <div className="flex items-center gap-4 p-3 border rounded-lg bg-accent/50">
                <div className="flex-1">
                  <h4 className="font-medium">{selectedNovel.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedNovel.pen_name}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="home_popular">Popular</SelectItem>
                          <SelectItem value="home_recomendation">
                            Home Recommendations
                          </SelectItem>
                          <SelectItem value="library_recommendation">
                            Library Recommendations
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <Button onClick={handleBulkAdd} disabled={isPending}>
                    Add
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Form>

        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid grid-cols-2 w-full max-w-xs">
            <TabsTrigger value="search">Search Results</TabsTrigger>
            <TabsTrigger value="recent">Recently Added</TabsTrigger>
          </TabsList>

          <TabsContent value="search">
            {searchTerm ? (
              <div className="space-y-4">
                {isPending ? (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground space-y-2">
                    {Array.from({ length: 2 }).map((_, i) => (
                      <Skeleton key={i} className=" rounded-lg" />
                    ))}
                  </div>
                ) : searchResults.length > 0 ? (
                  <ScrollArea className="h-[400px] rounded-md flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
                      {searchResults.map((novel) => (
                        <div
                          key={novel.novel_id}
                          className="group relative rounded-lg border p-3 hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex flex-col space-y-3">
                            <div className="relative aspect-[3/4] overflow-hidden rounded-md">
                              <Avatar className="h-full w-full rounded-md">
                                <AvatarImage
                                  src={
                                    novel.cover ||
                                    "https://via.placeholder.com/150x200"
                                  }
                                  alt={novel.title}
                                  className="object-cover"
                                />
                                <AvatarFallback className="bg-muted">
                                  {novel.title.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="absolute bottom-2 left-2">
                                <Badge variant="secondary" className="text-xs">
                                  {novel.pen_name}
                                </Badge>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <h4 className="font-medium line-clamp-2">
                                {novel.title}
                              </h4>
                              <p className="text-xs text-muted-foreground line-clamp-3">
                                {novel.description || "No synopsis available"}
                              </p>
                            </div>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="w-full"
                                  disabled={isPending}
                                >
                                  <span>Add to...</span>
                                  <ChevronDown className="ml-1 h-4 w-4" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-[200px] p-0">
                                <Command>
                                  <CommandInput placeholder="Search category..." />
                                  <CommandList>
                                    <CommandItem
                                      onSelect={() =>
                                        handleAdd(novel, "home_popular")
                                      }
                                    >
                                      <Check
                                        className={
                                          selectedNovel?.novel_id ===
                                            novel.novel_id &&
                                          selectedCategory === "home_popular"
                                            ? "opacity-100"
                                            : "opacity-0"
                                        }
                                      />
                                      Popular
                                    </CommandItem>
                                    <CommandItem
                                      onSelect={() =>
                                        handleAdd(novel, "home_recommendation")
                                      }
                                    >
                                      <Check
                                        className={
                                          selectedNovel?.novel_id ===
                                            novel.novel_id &&
                                          selectedCategory ===
                                            "home_recommendation"
                                            ? "opacity-100"
                                            : "opacity-0"
                                        }
                                      />
                                      Home Recs
                                    </CommandItem>
                                    <CommandItem
                                      onSelect={() =>
                                        handleAdd(
                                          novel,
                                          "library_recommendation"
                                        )
                                      }
                                    >
                                      <Check
                                        className={
                                          selectedNovel?.novel_id ===
                                            novel.novel_id &&
                                          selectedCategory ===
                                            "library_recommendation"
                                            ? "opacity-100"
                                            : "opacity-0"
                                        }
                                      />
                                      Library Recs
                                    </CommandItem>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground space-y-2">
                    <SearchIcon className="h-8 w-8" />
                    <p>No novels found matching your search</p>
                    <p className="text-sm">Try different keywords</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-muted-foreground space-y-2">
                <SearchIcon className="h-8 w-8" />
                <p>Search for novels to add</p>
                <p className="text-sm">Enter title, author, or tags</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="recent">
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <p>Recently added novels will appear here</p>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsAddDialogOpen(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
