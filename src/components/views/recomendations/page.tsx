"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Trash2,
  Edit,
  Check,
  X,
  Library,
  BookOpen,
} from "lucide-react";
import { toast as ToastComp } from "sonner";
import Image from "next/image";
import {
  AddSelectedNovelRequest,
  CategorySelectedNovel,
  GroupedSelectedNovelsResponse,
  SelectedNovelResponse,
  UpdateSelectedNovelRequest,
} from "@/src/lib/validations/selected-novel-validation";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { ResponsiveButton } from "../../atoms/responsive-button";
import { AddNovelDialog } from "./search-novels";
import { Session } from "next-auth";
import {
  addSelectedNovelAction,
  deleteSelectedNovelAction,
  updateSelectedNovelAction,
  bulkAddSelectedNovelsAction,
} from "@/src/lib/action/selected-noel-action";
import { LoadingToast } from "../../ui/loading/LoadingToast";
import { HeaderComp } from "../../atoms/header-comp";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import Link from "next/link";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
const toast = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => ToastComp(title, { description: description });
const NovelManagementPage = ({
  novelsInit,
  country_code,
  session,
}: {
  novelsInit: GroupedSelectedNovelsResponse;
  country_code: "en" | "id";
  session: Session;
}) => {
  const [homePopularNovels, setHomePopularNovels] = React.useState<
    SelectedNovelResponse[]
  >(novelsInit?.home_popular || []);
  const [homeRecommendedNovels, setHomeRecommendedNovels] = React.useState<
    SelectedNovelResponse[]
  >(novelsInit?.home_recommendation || []);
  const [libraryRecommendedNovels, setLibraryRecommendedNovels] =
    React.useState<SelectedNovelResponse[]>(
      novelsInit?.library_recommendation || []
    );

  const [selectedNovel, setSelectedNovel] =
    React.useState<SelectedNovelResponse | null>(null);
  // Hapus searchTerm dan searchResults karena AddNovelDialog menanganinya sendiri
  // const [searchTerm, setSearchTerm] = React.useState("");
  // const [searchResults, setSearchResults] = React.useState<NovelDetailResponse[]>([]);
  // const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false); // Dipindah ke AddNovelDialog
  const [isBulkEditMode, setIsBulkEditMode] = React.useState(false);
  const [selectedForBulk, setSelectedForBulk] = React.useState<number[]>([]);
  const [bulkCategory, setBulkCategory] =
    React.useState<CategorySelectedNovel>("home_popular");

  // useTransition untuk server actions
  const [isPending, startTransition] = React.useTransition();

  // Fungsi helper untuk mendapatkan setter state yang benar berdasarkan kategori
  const getSetterForCategory = React.useCallback(
    (
      category: CategorySelectedNovel
    ): React.Dispatch<React.SetStateAction<SelectedNovelResponse[]>> => {
      switch (category) {
        case "home_popular":
          return setHomePopularNovels;
        case "home_recommendation":
          return setHomeRecommendedNovels;
        case "library_recommendation":
          return setLibraryRecommendedNovels;
        default:
          throw new Error("Invalid category provided.");
      }
    },
    []
  ); // Dependencies kosong karena fungsi setter state stabil

  // Fungsi helper untuk mendapatkan array novel yang benar berdasarkan kategori
  const getNovelsForCategory = React.useCallback(
    (category: CategorySelectedNovel): SelectedNovelResponse[] => {
      switch (category) {
        case "home_popular":
          return homePopularNovels;
        case "home_recommendation":
          return homeRecommendedNovels;
        case "library_recommendation":
          return libraryRecommendedNovels;
        default:
          return [];
      }
    },
    [homePopularNovels, homeRecommendedNovels, libraryRecommendedNovels]
  );

  // Handle novel selection
  const handleSelectNovel = (novel: SelectedNovelResponse) => {
    setSelectedNovel(novel);
  };

  // Add novel
  const handleAddNovel = React.useCallback(
    async (novel: NovelDetailResponse, category: CategorySelectedNovel) => {
      startTransition(async () => {
        const data: AddSelectedNovelRequest = {
          source_novel_id: novel.novel_id,
          category_selected: category,
          country_code: country_code, // Gunakan country_code dari props
        };

        const response = await addSelectedNovelAction(data, session);

        if (response.status === "success" && response.payload.data) {
          getSetterForCategory(category)((prevNovels) => [
            ...prevNovels,
            response.payload.data!, // Asumsi data tidak null jika success
          ]);

          toast({
            title: "Novel Added",
            description: `${novel.title} has been added to ${
              category === "home_popular"
                ? "Popular"
                : category === "home_recommendation"
                  ? "Home Recommendation"
                  : "Library Recommendation"
            } section.`,
          });
        } else {
          toast({
            title: "Failed to Add Novel",
            description: response.message || "Something went wrong.",
          });
        }
      });
    },
    [country_code, getSetterForCategory, session]
  );

  // Remove novel
  const handleRemoveNovel = React.useCallback(
    async (id: number, category: CategorySelectedNovel) => {
      startTransition(async () => {
        const response = await deleteSelectedNovelAction(id, session);

        if (response.status === "success") {
          getSetterForCategory(category)((prevNovels) =>
            prevNovels.filter((novel) => novel.id !== id)
          );

          // Jika novel yang dihapus adalah yang sedang dipilih, reset selectedNovel
          if (
            selectedNovel?.id === id &&
            selectedNovel?.category_selected === category
          ) {
            setSelectedNovel(null);
          }

          toast({
            title: "Novel Removed",
            description: "The novel has been removed from the selected list.",
          });
        } else {
          toast({
            title: "Failed to Remove Novel",
            description: response.message || "Something went wrong.",
          });
        }
      });
    },
    [getSetterForCategory, selectedNovel, session]
  );

  // Update novel category (memindahkan antar state)
  const handleUpdateCategory = React.useCallback(
    async (
      id: number,
      oldCategory: CategorySelectedNovel,
      newCategory: CategorySelectedNovel
    ) => {
      startTransition(async () => {
        // 1. Temukan novel yang akan dipindahkan
        const novelToMove = getNovelsForCategory(oldCategory).find(
          (novel) => novel.id === id
        );

        if (!novelToMove) {
          toast({
            title: "Error",
            description: "Novel not found in the current category.",
          });
          return;
        }

        const data: UpdateSelectedNovelRequest = {
          category_selected: newCategory,
          country_code: novelToMove.country_code,
        };

        const response = await updateSelectedNovelAction(id, data, session);

        if (response.status === "success" && response.payload.data) {
          // 2. Hapus novel dari kategori lama di UI
          getSetterForCategory(oldCategory)((prevNovels) =>
            prevNovels.filter((novel) => novel.id !== id)
          );

          // 3. Tambahkan novel ke kategori baru di UI
          getSetterForCategory(newCategory)((prevNovels) => [
            ...prevNovels,
            response.payload.data!, // Gunakan data dari respons API
          ]);

          // Perbarui selectedNovel jika novel yang dipindahkan sedang dipilih
          if (selectedNovel?.id === id) {
            setSelectedNovel(response.payload.data!);
          }

          toast({
            title: "Category Updated",
            description: "The novel's category has been updated.",
          });
        } else {
          toast({
            title: "Failed to Update Category",
            description: response.message || "Something went wrong.",
          });
        }
      });
    },
    [getNovelsForCategory, getSetterForCategory, selectedNovel, session]
  );

  // Bulk operations
  const toggleBulkSelect = (id: number) => {
    setSelectedForBulk((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkUpdate = React.useCallback(async () => {
    startTransition(async () => {
      // Collect all novels from all categories
      let allNovels: SelectedNovelResponse[] = [
        ...homePopularNovels,
        ...homeRecommendedNovels,
        ...libraryRecommendedNovels,
      ];

      const novelsToUpdate = allNovels.filter((novel) =>
        selectedForBulk.includes(novel.id)
      );

      const bulkUpdateRequests: AddSelectedNovelRequest[] = novelsToUpdate.map(
        (novel) => ({
          source_novel_id: novel.source_novel_id,
          category_selected: bulkCategory,
          country_code: novel.country_code,
        })
      );

      // Delete selected novels first, then add them back with new category
      const deletePromises = selectedForBulk.map((id) =>
        deleteSelectedNovelAction(id, session)
      );

      const deleteResults = await Promise.all(deletePromises);
      const allDeletesSuccessful = deleteResults.every(
        (res) => res.status === "success"
      );

      if (!allDeletesSuccessful) {
        toast({
          title: "Bulk Update Failed",
          description:
            "Failed to remove some novels before updating. Please try again.",
        });
        return;
      }

      const addResponse = await bulkAddSelectedNovelsAction(
        bulkUpdateRequests,
        session
      );

      if (addResponse.status === "success" && addResponse.payload.data) {
        // Refresh all data after bulk operations to ensure consistency
        // Di sini Anda mungkin ingin memanggil ulang API utama untuk mendapatkan semua novel
        // atau membangun ulang state secara manual dari `addResponse.data`

        // Untuk sementara, kita akan membangun ulang state secara manual
        const updatedHomePopular = homePopularNovels.filter(
          (n) => !selectedForBulk.includes(n.id)
        );
        const updatedHomeRecommended = homeRecommendedNovels.filter(
          (n) => !selectedForBulk.includes(n.id)
        );
        const updatedLibraryRecommended = libraryRecommendedNovels.filter(
          (n) => !selectedForBulk.includes(n.id)
        );

        setHomePopularNovels([
          ...updatedHomePopular,
          ...(addResponse.payload.data.filter(
            (n) => n.category_selected === "home_popular"
          ) || []),
        ]);
        setHomeRecommendedNovels([
          ...updatedHomeRecommended,
          ...(addResponse.payload.data.filter(
            (n) => n.category_selected === "home_recommendation"
          ) || []),
        ]);
        setLibraryRecommendedNovels([
          ...updatedLibraryRecommended,
          ...(addResponse.payload.data.filter(
            (n) => n.category_selected === "library_recommendation"
          ) || []),
        ]);

        setSelectedForBulk([]);
        setIsBulkEditMode(false);

        toast({
          title: "Bulk Update Complete",
          description: `${addResponse.payload.data.length} novels have been updated.`,
        });
      } else {
        toast({
          title: "Bulk Update Failed",
          description:
            addResponse.message || "Something went wrong during bulk add.",
        });
      }
    });
  }, [
    bulkCategory,
    homePopularNovels,
    homeRecommendedNovels,
    libraryRecommendedNovels,
    selectedForBulk,
    session,
  ]);

  const handleBulkRemove = React.useCallback(async () => {
    startTransition(async () => {
      const deletePromises = selectedForBulk.map((id) =>
        deleteSelectedNovelAction(id, session)
      );

      const results = await Promise.all(deletePromises);
      const successfulDeletesCount = results.filter(
        (res) => res.status === "success"
      ).length;

      if (successfulDeletesCount > 0) {
        // Filter out selected novels from each category locally
        setHomePopularNovels((prev) =>
          prev.filter((novel) => !selectedForBulk.includes(novel.id))
        );
        setHomeRecommendedNovels((prev) =>
          prev.filter((novel) => !selectedForBulk.includes(novel.id))
        );
        setLibraryRecommendedNovels((prev) =>
          prev.filter((novel) => !selectedForBulk.includes(novel.id))
        );

        if (selectedNovel && selectedForBulk.includes(selectedNovel.id)) {
          setSelectedNovel(null);
        }

        setSelectedForBulk([]);
        setIsBulkEditMode(false);

        toast({
          title: "Bulk Removal Complete",
          description: `${successfulDeletesCount} novels have been removed.`,
        });
      } else {
        toast({
          title: "Bulk Removal Failed",
          description: "No novels were removed. Something went wrong.",
        });
      }
    });
  }, [
    homePopularNovels,
    homeRecommendedNovels,
    libraryRecommendedNovels,
    selectedForBulk,
    selectedNovel,
    session,
  ]);
  React.useEffect(() => {
    if (isPending) {
      ToastComp.custom((t) => (
        <LoadingToast
          title={"Processing..."}
          description={"may take some time"}
        />
      ));
    }
  }, [isPending]);
  return (
    <div className="flex flex-col h-full dark:bg-gray-900">
      <header className="p-4 border-b dark:border-gray-700">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <HeaderComp
            title="Novel Preference"
            description="Please to be careful when bulk updating novels. It will affect all novels in the category."
            icon={<Library className="size-5" />}
          />

          <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            {isBulkEditMode ? (
              <BulkEditControls
                onCancel={() => {
                  setIsBulkEditMode(false);
                  setSelectedForBulk([]);
                }}
                onRemove={handleBulkRemove}
                onCategoryChange={setBulkCategory}
                onApply={handleBulkUpdate}
              />
            ) : (
              <NormalModeControls
                onBulkEdit={() => setIsBulkEditMode(true)}
                country_code={country_code}
                onAddNovel={handleAddNovel}
              />
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        {/* Left Panel - Novel Lists */}
        <div className="w-full lg:w-1/2 flex flex-col border-b lg:border-b-0 lg:border-r dark:border-gray-700">
          <Tabs defaultValue="home_popular" className="h-full flex flex-col">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="home_popular">Popular</TabsTrigger>
              <TabsTrigger value="home_recommendation">Home Recs</TabsTrigger>
              <TabsTrigger value="library_recommendation">
                Library Recs
              </TabsTrigger>
            </TabsList>

            <TabsContent
              value="home_popular"
              className="flex-1 overflow-hidden"
            >
              <ScrollArea className="h-full p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {homePopularNovels.map((novel) => (
                    <NovelCard
                      key={novel.id}
                      novel={novel}
                      isSelected={selectedNovel?.id === novel.id}
                      isBulkEditMode={isBulkEditMode}
                      isBulkSelected={selectedForBulk.includes(novel.id)}
                      onSelect={handleSelectNovel}
                      onToggleBulkSelect={toggleBulkSelect}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent
              value="home_recommendation"
              className="flex-1 overflow-hidden"
            >
              <ScrollArea className="h-full p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {homeRecommendedNovels.map((novel) => (
                    <NovelCard
                      key={novel.id}
                      novel={novel}
                      isSelected={selectedNovel?.id === novel.id}
                      isBulkEditMode={isBulkEditMode}
                      isBulkSelected={selectedForBulk.includes(novel.id)}
                      onSelect={handleSelectNovel}
                      onToggleBulkSelect={toggleBulkSelect}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent
              value="library_recommendation"
              className="flex-1 overflow-hidden"
            >
              <ScrollArea className="h-full p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {libraryRecommendedNovels.map((novel) => (
                    <NovelCard
                      key={novel.id}
                      novel={novel}
                      isSelected={selectedNovel?.id === novel.id}
                      isBulkEditMode={isBulkEditMode}
                      isBulkSelected={selectedForBulk.includes(novel.id)}
                      onSelect={handleSelectNovel}
                      onToggleBulkSelect={toggleBulkSelect}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Novel Details */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {selectedNovel ? (
            <NovelDetails
              novel={selectedNovel}
              onUpdateCategory={handleUpdateCategory}
              onRemoveNovel={handleRemoveNovel}
              userId={session?.user.user_id ?? 245}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground dark:text-gray-400">
              <p>Select a novel to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Memoized sub-components

const BulkEditControls = React.memo(function BulkEditControls({
  onCancel,
  onRemove,
  onCategoryChange,
  onApply,
}: {
  onCancel: () => void;
  onRemove: () => void;
  onCategoryChange: (category: CategorySelectedNovel) => void;
  onApply: () => void;
}) {
  return (
    <>
      <ResponsiveButton
        variant="outline"
        icon={<X size={16} />}
        onClick={onCancel}
        hoverContent="Cancel bulk edit mode"
      >
        Cancel
      </ResponsiveButton>
      <ResponsiveButton
        variant="destructive"
        icon={<Trash2 size={16} />}
        onClick={onRemove}
        hoverContent="Remove selected novels"
      >
        Remove Selected
      </ResponsiveButton>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">
            <span className="hidden md:inline">Update Category</span>
            <Edit size={16} className="md:hidden" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => onCategoryChange("home_popular")}>
            Popular
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onCategoryChange("home_recommendation")}
          >
            Home Recommendation
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onCategoryChange("library_recommendation")}
          >
            Library Recommendation
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ResponsiveButton
        icon={<Check size={16} />}
        onClick={onApply}
        hoverContent="Apply changes to selected novels"
      >
        Apply Changes
      </ResponsiveButton>
    </>
  );
});

const NormalModeControls = React.memo(function NormalModeControls({
  onBulkEdit,
  country_code,
  onAddNovel,
}: {
  onBulkEdit: () => void;
  country_code: "en" | "id";
  onAddNovel: (novel: any, category: CategorySelectedNovel) => Promise<void>;
}) {
  return (
    <>
      <ResponsiveButton
        variant="secondary"
        icon={<Edit size={16} />}
        onClick={onBulkEdit}
        hoverContent="Enter bulk edit mode"
      >
        Bulk Edit
      </ResponsiveButton>
      <AddNovelDialog country_code={country_code} handleAddNovel={onAddNovel} />
    </>
  );
});

const NovelCard = React.memo(function NovelCard({
  novel,
  isSelected,
  isBulkEditMode,
  isBulkSelected,
  onSelect,
  onToggleBulkSelect,
}: {
  novel: any;
  isSelected: boolean;
  isBulkEditMode: boolean;
  isBulkSelected: boolean;
  onSelect: (novel: any) => void;
  onToggleBulkSelect: (id: number) => void;
}) {
  return (
    <div
      className={`relative cursor-pointer rounded-lg overflow-hidden transition-all ${
        isSelected ? "ring-2 ring-primary dark:ring-primary" : ""
      }`}
      onClick={() => onSelect(novel)}
    >
      {isBulkEditMode && (
        <div
          className={`absolute top-2 left-2 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 transition-colors ${
            isBulkSelected
              ? "bg-primary border-primary"
              : "bg-background border-muted dark:bg-gray-800 dark:border-gray-600"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBulkSelect(novel.id);
          }}
        >
          {isBulkSelected && <Check size={12} className="text-white" />}
        </div>
      )}
      <div className="aspect-[3/4] hover:opacity-90 transition-opacity">
        <Avatar className="rounded-sm w-full h-full">
          <AvatarImage
            src={novel.novels?.cover || "https://via.placeholder.com/150x200"}
            width={150}
            height={200}
            className="object-cover"
            alt={`Cover of ${novel.novels?.title}`}
            // unoptimized={true}
          />
          <AvatarFallback>
            <Skeleton className="w-full aspect-[3/4] rounded-lg" />
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
});

const NovelDetails = React.memo(function NovelDetails({
  novel,
  onUpdateCategory,
  onRemoveNovel,
  userId,
}: {
  novel: any;
  onUpdateCategory: (
    id: number,
    oldCategory: CategorySelectedNovel,
    newCategory: CategorySelectedNovel
  ) => void;
  onRemoveNovel: (id: number, category: CategorySelectedNovel) => void;
  userId: number;
}) {
  return (
    <>
      <div className="p-4 border-b dark:border-gray-700">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-bold dark:text-white">
            {novel.novels?.title}
          </h2>
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {[
                  "home_popular",
                  "home_recommendation",
                  "library_recommendation",
                ]
                  .filter((cat) => cat !== novel.category_selected)
                  .map((cat) => (
                    <DropdownMenuItem
                      key={cat}
                      onClick={() =>
                        onUpdateCategory(
                          novel.id,
                          novel.category_selected,
                          cat as CategorySelectedNovel
                        )
                      }
                    >
                      Move to{" "}
                      {cat === "home_popular"
                        ? "Popular"
                        : cat === "home_recommendation"
                          ? "Home Recommendation"
                          : "Library Recommendation"}
                    </DropdownMenuItem>
                  ))}
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() =>
                    onRemoveNovel(novel.id, novel.category_selected)
                  }
                >
                  Remove from Selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <Badge variant="outline" className="mt-2">
          {novel.category_selected === "home_popular"
            ? "Popular"
            : novel.category_selected === "home_recommendation"
              ? "Home Recommendation"
              : "Library Recommendation"}
        </Badge>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-32 flex-shrink-0">
              <div className="aspect-[3/4] object-cover ronded-sm">
                <Avatar className="w-full h-full rounded-sm">
                  <AvatarImage
                    src={
                      novel.novels?.cover ||
                      "https://via.placeholder.com/150x200"
                    }
                    // unoptimized={true}
                    className="object-cover"
                    width={150}
                    height={200}
                    alt={`Cover of ${novel.novels?.title}`}
                  />
                  <AvatarFallback>
                    <Skeleton className="w-full aspect-[3/4] rounded-lg" />
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            <div className="space-y-2 flex-1">
              <p className="text-muted-foreground dark:text-gray-400">
                {novel.novels?.pen_name}
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">
                  {novel.novels?.status === "ongoing" ? "Ongoing" : "Completed"}
                </Badge>
                <Badge variant="secondary">
                  {novel.novels?.total_chapters} Chapters
                </Badge>
                {novel.novels?.genres?.map((genre: any) => (
                  <Badge key={genre.genre_id} variant="outline">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <Separator className="dark:bg-gray-700" />

          <div>
            <h3 className="font-medium mb-2 dark:text-white">Description</h3>
            <p className="text-sm text-muted-foreground dark:text-gray-400">
              {novel.novels?.description || "No description available"}
            </p>
          </div>

          <Separator className="dark:bg-gray-700" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard
              title="Total Views"
              value={novel.novels?.total_views?.toLocaleString() || "0"}
            />
            <StatCard
              title="Total Purchases"
              value={novel.novels?.total_purchases?.toLocaleString() || "0"}
            />
            <StatCard
              title="Total Comments"
              value={novel.novels?.total_comments?.toLocaleString() || "0"}
            />
            <StatCard
              title="Total Words"
              value={novel.novels?.total_words?.toLocaleString() || "0"}
            />
          </div>

          <Separator className="dark:bg-gray-700" />

          <MetadataSection novel={novel} userId={userId} />
        </div>
      </ScrollArea>
    </>
  );
});

const StatCard = React.memo(function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <Card className="dark:bg-gray-800">
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl dark:text-white">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
});

const MetadataSection = React.memo(function MetadataSection({
  novel,
  userId,
}: {
  novel: any;
  userId: number;
}) {
  return (
    <div className="flex flex-col space-y-3">
      <div>
        <h3 className="font-medium mb-2 dark:text-white">Metadata</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground dark:text-gray-400">
              Created At
            </p>
            <RelativeTimeCard
              date={new Date(novel.created_at).toLocaleDateString()}
            />
          </div>
          <div>
            <p className="text-muted-foreground dark:text-gray-400">
              Updated At
            </p>
            <RelativeTimeCard
              date={new Date(novel.updated_at).toLocaleDateString()}
            />
          </div>
          <div>
            <p className="text-muted-foreground dark:text-gray-400">
              Publication Date
            </p>
            <p className="dark:text-white">
              <RelativeTimeCard
                date={new Date(
                  novel.novels?.publication_date
                ).toLocaleDateString()}
              />
            </p>
          </div>
          <div>
            <p className="text-muted-foreground dark:text-gray-400">
              Target Gender
            </p>
            <Badge variant={"outline"}>
              {novel.novels?.gender_target || "N/A"}
            </Badge>
          </div>
        </div>
      </div>
      <Button asChild>
        <Link
          href={`/dashboard/novels/${userId}/${novel.novels.novel_id}/reading`}
        >
          <DynamicLoadingIndicator>
            <BookOpen className="h-4 w-4" />
            Read this Novel ?
          </DynamicLoadingIndicator>
        </Link>
      </Button>
    </div>
  );
});
export default NovelManagementPage;
