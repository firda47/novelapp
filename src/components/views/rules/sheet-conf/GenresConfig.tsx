// components/GenresHeader.tsx
import React, { memo } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Save,
  Loader2,
  Plus,
  ExternalLink,
  Settings,
  Trash2,
} from "lucide-react";
import { Controller, UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Col } from "@/src/components/atoms/Col";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import Constant from "@/src/constants";
import {
  CreateGenreRequest,
  GenreResponse,
  UpdateGenreRequest,
} from "@/src/lib/dtos/novel-dto";
import Select from "@/src/components/form/Select";
import {
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

type GenresHeaderProps = {
  isPending: boolean;
  isCreateOpen: boolean;
  setIsCreateOpen: (val: boolean) => void;
  createForm: UseFormReturn<CreateGenreRequest>;
  handleCreate: () => void;
  isGenre?: boolean;
};

export const GenresHeader: React.FC<GenresHeaderProps> = memo(
  ({
    isPending,
    isCreateOpen,
    setIsCreateOpen,
    isGenre = true,
    createForm,
    handleCreate,
  }) => {
    return (
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">
          {isGenre ? "Genres" : "Main Genre"}
        </h1>

        <Sheet open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <SheetTrigger asChild>
            <Button variant="default" className="gap-2">
              <Plus className="h-4 w-4" />
              Create {isGenre ? "Genres" : "Main Genre"}
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-full sm:w-[540px] overflow-y-auto"
          >
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 text-2xl ">
                <ContainerIcons variant="blue">
                  <Plus className="h-6 w-6" />
                </ContainerIcons>
                Create {isGenre ? "Genres" : "Main Genre"}
              </SheetTitle>
            </SheetHeader>

            <form onSubmit={handleCreate} className="grid gap-6 py-6 px-4">
              <Col>
                <Label htmlFor="name">Name</Label>
                <Controller
                  name="name"
                  control={createForm.control}
                  render={({ field }) => (
                    <div className="flex gap-2 items-center">
                      <ContainerIcons variant="gray">
                        <ExternalLink className="h-4 w-4" />
                      </ContainerIcons>
                      <Input
                        {...field}
                        id="name"
                        className="flex-1"
                        disabled={isPending}
                        placeholder="Enter genre name"
                      />
                    </div>
                  )}
                />
                {createForm.formState.errors.name && (
                  <span className="text-red-500 text-sm">
                    {createForm.formState.errors.name.message}
                  </span>
                )}
              </Col>

              <Col>
                <Label htmlFor="gender">Gender</Label>
                <Controller
                  name="gender"
                  control={createForm.control}
                  render={({ field }) => (
                    <Select
                      onChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isPending}
                      options={Constant.GENRES_GENDER}
                    />
                  )}
                />
                {createForm.formState.errors.gender && (
                  <span className="text-red-500 text-sm">
                    {createForm.formState.errors.gender.message}
                  </span>
                )}
              </Col>

              <Col>
                <Label htmlFor="country_code">Country Code</Label>
                <Controller
                  name="country_code"
                  control={createForm.control}
                  render={({ field }) => (
                    <Input
                      onChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isPending}
                    />
                  )}
                />
                {createForm.formState.errors.country_code && (
                  <span className="text-red-500 text-sm">
                    {createForm.formState.errors.country_code.message}
                  </span>
                )}
              </Col>

              <SheetFooter className="mt-4">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full sm:w-auto gap-2"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  {isPending ? "Creating..." : "Create Genre"}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>
    );
  }
);

type UpdateGenreSheetProps = {
  isPending: boolean;
  isUpdateOpen: boolean;
  setIsUpdateOpen: (val: boolean) => void;
  updateForm: UseFormReturn<UpdateGenreRequest>;
  handleUpdate: () => void;
};

export const UpdateGenreSheet: React.FC<UpdateGenreSheetProps> = memo(
  ({ isPending, isUpdateOpen, setIsUpdateOpen, updateForm, handleUpdate }) => {
    return (
      <Sheet open={isUpdateOpen} onOpenChange={setIsUpdateOpen}>
        <SheetContent
          side="right"
          className="w-full sm:w-[540px] overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-2xl">
              <ContainerIcons variant="blue">
                <Settings className="h-6 w-6" />
              </ContainerIcons>
              Update Genre
            </SheetTitle>
          </SheetHeader>

          <form onSubmit={handleUpdate} className="grid gap-6 py-6 px-4">
            <Col>
              <Label htmlFor="name">Name</Label>
              <Controller
                name="name"
                control={updateForm.control}
                render={({ field }) => (
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <ExternalLink className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      {...field}
                      id="name"
                      className="flex-1"
                      disabled={isPending}
                      placeholder="Enter genre name"
                    />
                  </div>
                )}
              />
              {updateForm.formState.errors.name && (
                <span className="text-red-500 text-sm">
                  {updateForm.formState.errors.name.message}
                </span>
              )}
            </Col>

            <Col>
              <Label htmlFor="gender">Gender</Label>
              <Controller
                name="gender"
                control={updateForm.control}
                render={({ field }) => (
                  <Select
                    onChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isPending}
                    options={Constant.GENRES_GENDER}
                  />
                )}
              />
              {updateForm.formState.errors.gender && (
                <span className="text-red-500 text-sm">
                  {updateForm.formState.errors.gender.message}
                </span>
              )}
            </Col>

            <Col>
              <Label htmlFor="country_code">Country Code</Label>
              <Controller
                name="country_code"
                control={updateForm.control}
                render={({ field }) => (
                  <Input
                    onChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isPending}
                  />
                )}
              />
              {updateForm.formState.errors.country_code && (
                <span className="text-red-500 text-sm">
                  {updateForm.formState.errors.country_code.message}
                </span>
              )}
            </Col>

            <SheetFooter className="mt-4">
              <Button
                type="submit"
                disabled={isPending}
                className="w-full sm:w-auto gap-2"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isPending ? "Updating..." : "Update Genre"}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    );
  }
);
type DeleteGenreDialogProps = {
  isPending: boolean;
  isDeleteOpen: boolean;
  setIsDeleteOpen: (val: boolean) => void;
  name: string | null;
  handleDelete: () => void;
};

export const DeleteGenreDialog: React.FC<DeleteGenreDialogProps> = memo(
  ({ isPending, isDeleteOpen, setIsDeleteOpen, name, handleDelete }) => {
    return (
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Genre</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the genre "<strong>{name}</strong>
              "? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={isPending}
                className="gap-2"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                {isPending ? "Deleting..." : "Delete"}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
);
