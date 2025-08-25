"use client";
import {
  CreateGenreRequest,
  GenreResponse,
  GetGenresPaginatedRequest,
  UpdateGenreRequest,
} from "@/src/lib/dtos/novel-dto";
import { GenresTable } from "../../ui/table/genre-table";
import { memo, useEffect, useState, useTransition } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateGenreRequestSchema,
  UpdateGenreRequestSchema,
} from "@/src/lib/validations/novel-validation";
import { toast } from "sonner";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import {
  createGenreAction,
  deleteGenreAction,
  updateGenreAction,
} from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import {
  DeleteGenreDialog,
  GenresHeader,
  UpdateGenreSheet,
} from "./sheet-conf/GenresConfig";
import { IPagination } from "@/src/types/api";
import { GenrePagination } from "./genres-config/GenrePagination";
import { usePathname, useRouter } from "next/navigation";
import ListSkeleton from "../../skeleton/ListSkeleton";

type GenresPageClientProps = SessionProps & {
  initialGenres: GenreResponse[];
  paginations: IPagination;
  searchParams?: Record<string, any>;
};
function GenresPageClient({
  initialGenres,
  searchParams,
  session,
  paginations,
}: GenresPageClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [genres, setGenres] = useState<GenreResponse[]>(initialGenres);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<GenreResponse | null>(
    null
  );

  // Form untuk create genre
  const createForm = useForm<CreateGenreRequest>({
    resolver: zodResolver(CreateGenreRequestSchema),
    defaultValues: {
      name: "",
      gender: "neutral",
      country_code: "id",
    },
  });

  // Form untuk update genre
  const updateForm = useForm<UpdateGenreRequest>({
    resolver: zodResolver(UpdateGenreRequestSchema),
    defaultValues: {
      name: "",
      gender: "neutral",
      country_code: "id",
    },
  });

  // Set default values untuk update form saat genre dipilih
  useEffect(() => {
    if (selectedGenre && isUpdateOpen) {
      updateForm.reset({
        name: selectedGenre.name,
        gender: selectedGenre.gender,
        country_code: selectedGenre.country_code,
      });
    }
  }, [selectedGenre, isUpdateOpen, updateForm]);

  // Handler untuk create genre
  const handleCreate = createForm.handleSubmit((data) => {
    startTransition(async () => {
      const response = await createGenreAction(data, session);
      if (response.status_code === 201 && response.payload.data) {
        setGenres((prev) => [...prev, response.payload.data as GenreResponse]);
        toast.success("Genre created successfully");
        setIsCreateOpen(false);
        createForm.reset();
      } else {
        toast.error("Failed to create genre", {
          description: response.message,
        });
      }
    });
  });

  // Handler untuk update genre
  const handleUpdate = updateForm.handleSubmit((data) => {
    if (!selectedGenre) return;
    startTransition(async () => {
      const response = await updateGenreAction(
        selectedGenre.genre_id,
        data,
        session
      );
      if (response.status_code === 200 && response.payload.data) {
        setGenres((prev) =>
          prev.map((g) =>
            g.genre_id === response.payload.data!.genre_id
              ? response.payload.data!
              : g
          )
        );
        toast.success("Genre updated successfully");
        setIsUpdateOpen(false);
        setSelectedGenre(null);
      } else {
        toast.error("Failed to update genre", {
          description: response.message,
        });
      }
    });
  });

  // Handler untuk delete genre
  const handleDelete = () => {
    if (!selectedGenre) return;
    startTransition(async () => {
      const response = await deleteGenreAction(selectedGenre.genre_id, session);
      if (response.status_code === 200) {
        setGenres((prev) =>
          prev.filter((g) => g.genre_id === selectedGenre.genre_id)
        );
        toast.success("Genre deleted successfully");
        setIsDeleteOpen(false);
        setSelectedGenre(null);
      } else {
        toast.error("Failed to delete genre", {
          description: response.payload.errors[0].message,
        });
      }
    });
  };

  // Handler untuk aksi klik pada tabel
  const onGenreClick = (type: "update" | "delete", genre: GenreResponse) => {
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
      setGenres(initialGenres);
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
      />

      <DisplayedGenres
        isPending={isPending}
        genres={genres}
        onClick={onGenreClick}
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
    onClick: (type: "update" | "delete", id: GenreResponse) => void;
    genres: GenreResponse[];
    isPending: boolean;
  }) => (
    <>
      {genres.length > 0 ? (
        <div className="border rounded-lg bg-white dark:bg-gray-800">
          {isPending ? (
            <ListSkeleton />
          ) : (
            <GenresTable data={genres} onClick={onClick} />
          )}
        </div>
      ) : (
        <div className="flex-1 items-center justify-center">
          <PlaceHolderEmpytList
            title="No Genres Created Found "
            description="Create a new Genre for Mobile Configuration"
            variant="minimal"
          />
        </div>
      )}
    </>
  )
);
export default GenresPageClient;
