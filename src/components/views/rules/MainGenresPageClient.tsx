"use client";

import { useState, useTransition, useEffect, memo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";
import { SessionProps } from "@/src/types";
import { MainGenres } from "@/src/lib/dtos/novel-dto";
import {
  CreateMainGenreRequest,
  UpdateMainGenreRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import {
  CreateMainGenreRequestSchema,
  UpdateMainGenreRequestSchema,
} from "@/src/lib/validations/novel-validation";
import {
  createMainGenreAction,
  deleteMainGenreAction,
  updateMainGenreAction,
} from "@/src/lib/action/app-config-action";
import { MainGenresTable } from "../../ui/table/main-genre-table";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import {
  DeleteGenreDialog,
  GenresHeader,
  UpdateGenreSheet,
} from "./sheet-conf/GenresConfig";
import { IPagination } from "@/src/types/api";
import { usePathname, useRouter } from "next/navigation";
import { GenrePagination } from "./genres-config/GenrePagination";
import ListSkeleton from "../../skeleton/ListSkeleton";
type MainGenresPageClientProps = SessionProps & {
  initialGenres: MainGenres[];
  paginations: IPagination;
  searchParams?: Record<string, any>;
};

export default function MainGenresPageClient({
  initialGenres,
  session,
  searchParams,
  paginations,
}: MainGenresPageClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [mainGenres, setMainGenres] = useState<MainGenres[]>(initialGenres);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<MainGenres | null>(null);

  // Form untuk create
  const createForm = useForm<CreateMainGenreRequest>({
    resolver: zodResolver(CreateMainGenreRequestSchema),
    defaultValues: {
      name: "",
      gender: "neutral",
      country_code: "id",
    },
  });

  // Form untuk update
  const updateForm = useForm<UpdateMainGenreRequest>({
    resolver: zodResolver(UpdateMainGenreRequestSchema),
    defaultValues: {
      name: "",
      gender: "neutral",
      country_code: "id",
    },
  });

  // Set default saat edit
  useEffect(() => {
    if (selectedGenre && isUpdateOpen) {
      updateForm.reset({
        name: selectedGenre.name,
        gender: selectedGenre.gender,
        country_code: selectedGenre.country_code,
      });
    }
  }, [selectedGenre, isUpdateOpen, updateForm]);

  // Create handler
  const handleCreate = createForm.handleSubmit((data) => {
    startTransition(async () => {
      const response = await createMainGenreAction(data, session);
      if (response.status_code === 201 && response.payload.data) {
        if (response.payload.data) {
          setMainGenres((prev) => [
            response.payload.data as MainGenres,
            ...prev,
          ]);
        }
        toast.success("Main genre created successfully");
        setIsCreateOpen(false);
        createForm.reset();
      } else {
        toast.error("Failed to create main genre", {
          description: response.message,
        });
      }
    });
  });

  // Update handler
  const handleUpdate = updateForm.handleSubmit((data) => {
    if (!selectedGenre) return;
    startTransition(async () => {
      const response = await updateMainGenreAction(
        selectedGenre.main_genre_id,
        data,
        session
      );
      if (response.status_code === 200 && response.payload.data) {
        setMainGenres((prev) =>
          prev.map((g) =>
            g.main_genre_id === response.payload.data!.main_genre_id
              ? response.payload.data!
              : g
          )
        );
        toast.success("Main genre updated successfully");
        setIsUpdateOpen(false);
        setSelectedGenre(null);
      } else {
        toast.error("Failed to update main genre", {
          description: response.message,
        });
      }
    });
  });

  // Delete handler
  const handleDelete = () => {
    if (!selectedGenre) return;
    startTransition(async () => {
      const response = await deleteMainGenreAction(
        selectedGenre.main_genre_id,
        session
      );
      if (response.status_code === 200) {
        setMainGenres((prev) =>
          prev.filter((g) => g.main_genre_id === selectedGenre.main_genre_id)
        );
        toast.success("Main genre deleted successfully");
        setIsDeleteOpen(false);
        setSelectedGenre(null);
      } else {
        toast.error("Failed to delete main genre", {
          description: response.payload.errors?.[0]?.message,
        });
      }
    });
  };

  const onMainGenreClick = (type: "update" | "delete", genre: MainGenres) => {
    setSelectedGenre(genre);
    if (type === "update") {
      setIsUpdateOpen(true);
    } else {
      setIsDeleteOpen(true);
    }
  };
  const updateSearchParams = (newParams: Record<string, string>) => {
    const params =
      searchParams &&
      new URLSearchParams({
        ...searchParams,
        page: searchParams.page.toString(),
      });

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
  const handlePageChange = (page: number) => {
    updateSearchParams({ page: page.toString() });
  };
  useEffect(() => {
    if (initialGenres) {
      setMainGenres(initialGenres);
    }
  }, [initialGenres]);
  return (
    <div className="mt-6">
      <GenresHeader
        isPending={isPending}
        isCreateOpen={isCreateOpen}
        setIsCreateOpen={setIsCreateOpen}
        createForm={createForm}
        handleCreate={handleCreate}
        isGenre={false}
      />

      <DisplayedGenres
        isPending={isPending}
        genres={mainGenres}
        onClick={onMainGenreClick}
      />
      {paginations && (
        <div className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 border-t">
          <GenrePagination
            pagination={paginations}
            currentPage={parseInt(searchParams?.page || "1")}
            onPageChange={handlePageChange}
          />
        </div>
      )}
      <UpdateGenreSheet
        isPending={isPending}
        isUpdateOpen={isUpdateOpen}
        setIsUpdateOpen={setIsUpdateOpen}
        updateForm={updateForm}
        handleUpdate={handleUpdate}
      />

      <DeleteGenreDialog
        isPending={isPending}
        isDeleteOpen={isDeleteOpen}
        setIsDeleteOpen={setIsDeleteOpen}
        name={selectedGenre?.name ?? ""}
        handleDelete={handleDelete}
      />
    </div>
  );
}

const DisplayedGenres = memo(
  ({
    genres,
    onClick,
    isPending,
  }: {
    onClick: (type: "update" | "delete", id: MainGenres) => void;
    genres: MainGenres[];
    isPending: boolean;
  }) => (
    <>
      {genres.length > 0 ? (
        <div className="border rounded-lg bg-white dark:bg-gray-800">
          {isPending ? (
            <ListSkeleton />
          ) : (
            <MainGenresTable data={genres} onClick={onClick} />
          )}
        </div>
      ) : (
        <div className="flex-1 items-center justify-center">
          <PlaceHolderEmpytList
            title="No Main Genres Created Found "
            description="Create a new Main Genre for Mobile Configuration"
            variant="minimal"
          />
        </div>
      )}
    </>
  )
);
