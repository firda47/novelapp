"use client";

import { useCallback, useEffect, useTransition } from "react";
import { z } from "zod";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FilePlus, PlusIcon } from "lucide-react";
import { createDocumentation } from "@/src/lib/services/server/doc-service";
import { ResponsiveButton } from "../../atoms/responsive-button";
import { useDocumentationContext } from "@/src/context/DocumentationContext";
import { useDocumentationCategoryContext } from "@/src/context/DocumentationCategoryContext";

const formSchema = z
  .object({
    title: z.string().min(1, { message: "Title is required." }),
    slug: z.string().min(1, { message: "Slug is required." }),
    display_order: z.string().min(1, { message: "Display order is required." }),
    category: z.string().optional(), // optional agar bisa kosong jika parent dipilih
    parent_documentation_id: z.string().optional(),
  })
  .refine(
    (data) =>
      (data.category && !data.parent_documentation_id) ||
      (!data.category && data.parent_documentation_id),
    {
      message:
        "Either Category or Parent Documentation must be selected, not both.",
      path: ["category"], // error akan muncul di field category
    }
  );

type FormValues = z.infer<typeof formSchema>;

interface CreateDocProps {
  session: { accessToken?: string };
}

export function CreateDoc({ session }: CreateDocProps) {
  const { createDoc, isLoading, documents } = useDocumentationContext(); //From Context

  const { categories } = useDocumentationCategoryContext();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      display_order: "1",
      category: "",
      parent_documentation_id: "",
    },
  });

  const onSubmit = useCallback(
    async (values: FormValues) => {
      if (!session?.accessToken) {
        toast.error("Please login to create a document.");
        return;
      }
      // console.log("INI DARI PAYLOAD SUBMIT ", { values });

      const parent_documentation_id =
        values.parent_documentation_id && values.parent_documentation_id !== "0"
          ? Number(values.parent_documentation_id)
          : undefined;

      const source_category_id =
        values.category && values.category !== "0"
          ? Number(values.category)
          : undefined;
      try {
        await createDoc(
          {
            title: values.title.trim(),
            slug: values.slug.trim(),
            content: JSON.stringify({ blocks: [] }),
            display_order: Number(values.display_order),
            source_category_id,
            is_published: false,
            parent_documentation_id,
          },
          session.accessToken!
        );
        form.reset();
      } catch (err: any) {
        toast.error(`Failed to create document: ${err.message}`);
      }
    },
    [createDoc, session]
  );
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "category" && value.category) {
        form.setValue("parent_documentation_id", ""); // kosongkan parent
      }
      if (name === "parent_documentation_id" && value.parent_documentation_id) {
        form.setValue("category", ""); // kosongkan category
      }
    });

    return () => subscription.unsubscribe();
  }, [form]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <ResponsiveButton
          icon={<FilePlus className="h-4 w-4" />}
          hoverContent={
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">Create New Document</h4>
              <p className="text-sm">
                Start a new blank document or choose from templates
              </p>
            </div>
          }
        >
          <div className="flex flex-row gap-2 items-center">
            <PlusIcon /> Docs
          </div>
        </ResponsiveButton>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Create New Document</DialogTitle>
              <DialogDescription>
                Fill in the form to create a document.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4 w-full">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Untitled Document" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug</FormLabel>
                    <FormControl>
                      <Input placeholder="untitled-document" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="parent_documentation_id"
                render={({ field }) => {
                  const isCategorySelected = !!form.watch("category");
                  return (
                    <FormItem>
                      <FormLabel>Parent Documentation</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value} // Use the form state value
                          disabled={isCategorySelected}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Parent Documentation" />
                          </SelectTrigger>
                          <SelectContent>
                            {documents.map((item) => (
                              <SelectItem
                                value={item.documentation_id.toString()}
                                key={item.documentation_id}
                              >
                                {item.title} of {item.slug}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => {
                  const isParentSelected = !!form.watch(
                    "parent_documentation_id"
                  );

                  // console.log(
                  //   "FROW parent_documentation_id ",
                  //   form.watch("parent_documentation_id")
                  // );
                  return (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={isParentSelected}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((item) => (
                              <SelectItem
                                value={item.category_id.toString()}
                                key={item.category_id}
                              >
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />

              <FormField
                control={form.control}
                name="display_order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Display Order</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} defaultValue={"1"}>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder="Display Order"
                            className="w-full"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                            <SelectItem value={item.toString()} key={item}>
                              Order {item}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="destructive"
                onClick={() => form.reset()}
              >
                Reset
              </Button>

              <Button type="submit" disabled={isLoading}>
                Create
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
