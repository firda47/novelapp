"use client";

import { useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCategory } from "@/src/lib/services/server/doc-service";
import { SessionProps } from "@/src/types";
import { ResponsiveButton } from "../../atoms/responsive-button";
import { FolderPlus, PlusIcon } from "lucide-react";
import { useDocumentationCategoryContext } from "@/src/context/DocumentationCategoryContext";

export function CreateCat({ session }: SessionProps) {
  const { setCategories } = useDocumentationCategoryContext(); ///Context yang akan dibuat
  const [form, setForm] = useState({ name: "", slug: "" });
  const [isPending, startTransition] = useTransition();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!session?.accessToken) {
        toast.error("Please login to create a category.");
        return;
      }

      startTransition(async () => {
        const res = await createCategory(form, session.accessToken!);
        if (res.status === "success" && res.payload.data) {
          toast.success("Category created successfully");
          setCategories((prev) => [...prev, res.payload.data!]); //Set if Succes
        } else {
          toast.error(res.message || "Failed to create category");
        }
      });
    },
    [form, session?.accessToken]
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <ResponsiveButton
          variant="outline"
          icon={<FolderPlus className="h-4 w-4" />}
          hoverContent={
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">
                Create Document Category
              </h4>
              <p className="text-sm">
                Organize your documents into folders and categories
              </p>
            </div>
          }
        >
          <div className="flex flex-row gap-2 items-center">
            <PlusIcon /> Docs Category
          </div>
        </ResponsiveButton>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create Documentation Category</DialogTitle>
            <DialogDescription>
              Add a new category to organize your documents.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Frontend"
                disabled={isPending}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="e.g. frontend"
                disabled={isPending}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isPending}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
