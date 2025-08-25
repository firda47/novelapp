"use client";

import {
  useState,
  useEffect,
  useRef,
  memo,
  useMemo,
  useCallback,
  useTransition,
} from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import { useSession } from "next-auth/react";
import { AppHeaderLayout } from "@/src/layout/ParentLayout";
import Constant from "@/src/constants";
import { useSidebar } from "@/src/context/SidebarContext";
import { CreateDoc } from "./CreateDocumentationDialog";
import {
  ChartNoAxesGantt,
  ChevronDown,
  Copy,
  FileText,
  GalleryVerticalEnd,
  Pencil,
  PlusCircle,
  Trash2,
} from "lucide-react";
import { CreateCat } from "./CreateCategory";
import { SessionProps } from "@/src/types";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarGroup,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarRail,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { DocumentationResponse } from "@/src/lib/dtos/doc-dto";
import { UndoButton } from "../../workspace/UndoButton";
import { RedoButton } from "../../workspace/Redo";
import { useDocumentationContext } from "@/src/context/DocumentationContext";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
import { useDocumentationCategoryContext } from "@/src/context/DocumentationCategoryContext";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Input } from "@/components/ui/input";
import Checkbox from "../../form/input/Checkbox";
type DocsInternalHeaderProps = {};

export const DocsInternalHeader: React.FC<DocsInternalHeaderProps> = () => {
  const { data: session } = useSession();
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } =
    useSidebar("docs");

  const inputRef = useRef<HTMLInputElement>(null);

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const toggleApplicationMenu = () => {
    setApplicationMenuOpen(!isApplicationMenuOpen);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AppHeaderLayout isMobileOpen={isMobileOpen}>
      <div className="flex flex-col items-center justify-between grow lg:flex-row lg:px-6">
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b border-border sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <Button
            variant="outline"
            size="icon"
            onClick={handleToggle}
            aria-label="Toggle Sidebar"
            className="lg:h-11 lg:w-11"
          >
            <ChartNoAxesGantt className="h-[24px] w-[24px] lg:w-4 lg:h-3" />
          </Button>

          <Link href="/" className="lg:hidden">
            <Image
              width={32}
              height={32}
              className="dark:hidden"
              src={Constant.smallLogo}
              alt="Logo"
            />
            <Image
              width={154}
              height={32}
              className="hidden dark:block"
              src={Constant.smallLogo}
              alt="Logo"
            />
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleApplicationMenu}
            className="lg:hidden"
          >
            <ChartNoAxesGantt className="h-[24px] w-[24px] lg:w-4 lg:h-3" />
          </Button>

          <div className="hidden lg:flex items-center gap-2">
            {/* ITS SERVER COMPONENT NEEDED */}
            <CreateDoc session={session!} />
          </div>
        </div>
        <div
          className={`${
            isApplicationMenuOpen ? "flex" : "hidden"
          } items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none`}
        >
          <div className="flex items-center gap-2 2xsm:gap-3">
            {/* <div className="flex gap-2 p-4"></div> */}
            <UndoButton />
            <RedoButton />
            {/* <SaveDoc session={session!} /> */}
          </div>
          {/* ITS SERVER COMPONENT NEEDED */}
          <CreateCat session={session!} />
        </div>
      </div>
    </AppHeaderLayout>
  );
};
interface AppSidebarProps {
  documents: DocumentationResponse[];
}

const formSchema = z
  .object({
    title: z.string().min(1, { message: "Title is required." }),
    slug: z.string().min(1, { message: "Slug is required." }),
    display_order: z.string().min(1, { message: "Display order is required." }),
    category: z.string().optional(),
    parent_documentation_id: z.string().optional(),
    is_published: z.boolean().optional(),
  })
  .refine(
    (data) =>
      (data.category && !data.parent_documentation_id) ||
      (!data.category && data.parent_documentation_id) ||
      (!data.category && !data.parent_documentation_id),
    {
      message:
        "Either Category or Parent Documentation must be selected, not both.",
      path: ["category"],
    }
  );

type FormValues = z.infer<typeof formSchema>;

export function DocSidebars({ session }: SessionProps) {
  const { documents, updateDoc, deleteDoc, isLoading } =
    useDocumentationContext();
  const { categories } = useDocumentationCategoryContext();
  const [openUpdate, setOpenUpdate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocumentationResponse | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      display_order: "1",
      category: "",
      parent_documentation_id: "",
      is_published: false,
    },
  });

  const groupedDocuments = useMemo(() => {
    const map = new Map<number, DocumentationResponse[]>();
    for (const doc of documents) {
      if (doc.source_category_id == null) continue;
      if (!map.has(doc.source_category_id)) {
        map.set(doc.source_category_id, []);
      }
      map.get(doc.source_category_id)!.push(doc);
    }
    return map;
  }, [documents]);

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => groupedDocuments.has(cat.category_id));
  }, [categories, groupedDocuments]);

  const handleUpdateClick = useCallback(
    (doc: DocumentationResponse) => {
      setSelectedDoc(doc);
      form.reset({
        title: doc.title || "",
        slug: doc.slug || "",
        display_order: doc.display_order?.toString() || "1",
        category: doc.source_category_id?.toString() || "",
        parent_documentation_id: doc.parent_documentation_id?.toString() || "",
        is_published: doc.is_published || false,
      });
      setOpenUpdate(true);
    },
    [form]
  );

  const handleDeleteClick = useCallback((doc: DocumentationResponse) => {
    setSelectedDoc(doc);
    setOpenDelete(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (!session?.accessToken || !selectedDoc?.documentation_id) {
      toast.error("Invalid session or document.");
      return;
    }

    startTransition(async () => {
      try {
        await deleteDoc(selectedDoc.documentation_id, session.accessToken!);
        setOpenDelete(false);
        setSelectedDoc(null);
      } catch (error) {
        toast.error("Failed to delete documentation.");
      }
    });
  }, [selectedDoc, session?.accessToken, deleteDoc]);

  const onSubmit = useCallback(
    async (values: FormValues) => {
      if (!session?.accessToken || !selectedDoc?.documentation_id) {
        toast.error("Invalid session or document.");
        return;
      }

      const parent_documentation_id = values.parent_documentation_id
        ? Number(values.parent_documentation_id)
        : undefined;
      const source_category_id = values.category
        ? Number(values.category)
        : undefined;

      startTransition(async () => {
        try {
          await updateDoc(
            selectedDoc.documentation_id,
            {
              title: values.title.trim(),
              slug: values.slug.trim(),
              content: selectedDoc.content,
              display_order: Number(values.display_order),
              source_category_id,
              is_published: values.is_published || selectedDoc.is_published,
              parent_documentation_id,
            },
            session.accessToken!
          );
          setOpenUpdate(false);
          toast.success("Documentation updated successfully.");
        } catch (error) {
          toast.error("Failed to update documentation.");
        }
      });
    },
    [selectedDoc, session?.accessToken, updateDoc]
  );
  const reminderCreateDocs = useCallback(() => {
    toast.success("Please Selected 'Create Docs' for added Sub Docs");
  }, []);
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "category" && value.category) {
        form.setValue("parent_documentation_id", "");
      }
      if (name === "parent_documentation_id" && value.parent_documentation_id) {
        form.setValue("category", "");
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  return (
    <>
      <SidebarHeader className="hidden lg:block">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/docs">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <DynamicLoadingIndicator>
                    <GalleryVerticalEnd className="size-4" />
                  </DynamicLoadingIndicator>
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Fiksi Plus Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {filteredCategories.length === 0 ? (
          <div className="text-center text-muted-foreground p-4">
            Empty Categories, let's create a new one
          </div>
        ) : (
          filteredCategories.map((category) => (
            <SidebarGroup key={category.category_id} title={category.name}>
              <SidebarGroupLabel>{category.name}</SidebarGroupLabel>
              <SidebarMenu>
                {groupedDocuments.get(category.category_id)!.map((doc) => (
                  <ContextMenu key={doc.documentation_id}>
                    <ContextMenuTrigger asChild>
                      <div className="w-full">
                        {/* Tambahkan wrapper div */}
                        <SidebarMenuItem>
                          <SidebarMenuButton asChild>
                            <Link
                              href={`/dashboard/docs/${doc.slug}`}
                              className="font-medium flex items-center gap-2 w-full px-3 py-2 hover:bg-accent rounded-md transition-colors"
                            >
                              <MemoizeIcons />
                              <span className="flex-1 truncate">
                                {doc.title}
                              </span>
                              {doc.children && doc.children.length > 0 && (
                                <ChevronDown className="h-4 w-4 ml-auto" />
                              )}
                            </Link>
                          </SidebarMenuButton>

                          {doc.children && doc.children.length > 0 && (
                            <SidebarMenuSub>
                              {doc.children.map(
                                (child: DocumentationResponse) => (
                                  <ContextMenu key={child.documentation_id}>
                                    <ContextMenuTrigger asChild>
                                      <div className="w-full">
                                        <SidebarMenuSubItem>
                                          <SidebarMenuSubButton asChild>
                                            <Link
                                              href={`/dashboard/docs/${doc.slug}/${child.slug}`}
                                              className="flex items-center gap-2 w-full px-3 py-2 pl-8 hover:bg-accent rounded-md transition-colors text-sm"
                                            >
                                              <MemoizeIcons />
                                              <span className="flex-1 truncate">
                                                {child.title}
                                              </span>
                                            </Link>
                                          </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                      </div>
                                    </ContextMenuTrigger>
                                    <ContextMenuContent className="w-48">
                                      <ContextMenuGroup>
                                        <ContextMenuItem
                                          onClick={() =>
                                            navigator.clipboard.writeText(
                                              `https://studio.fiksiplus.com/docs/${doc.slug}/${child.slug}`
                                            )
                                          }
                                        >
                                          <Copy className="mr-2 h-4 w-4" />
                                          Copy Link
                                        </ContextMenuItem>
                                        <ContextMenuItem
                                          onClick={() =>
                                            handleUpdateClick(child)
                                          }
                                        >
                                          <Pencil className="mr-2 h-4 w-4" />
                                          Edit
                                        </ContextMenuItem>
                                      </ContextMenuGroup>
                                      <ContextMenuSeparator />
                                      <ContextMenuItem
                                        onClick={() => handleDeleteClick(child)}
                                        className="text-destructive focus:text-destructive"
                                      >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                        <ContextMenuShortcut>
                                          ⌘⌫
                                        </ContextMenuShortcut>
                                      </ContextMenuItem>
                                    </ContextMenuContent>
                                  </ContextMenu>
                                )
                              )}
                            </SidebarMenuSub>
                          )}
                        </SidebarMenuItem>
                      </div>
                    </ContextMenuTrigger>

                    <ContextMenuContent className="w-48">
                      <ContextMenuGroup>
                        <ContextMenuItem
                          onClick={() =>
                            navigator.clipboard.writeText(
                              `https://studio.fiksiplus.com/docs/${doc.slug}`
                            )
                          }
                        >
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Link
                        </ContextMenuItem>
                        <ContextMenuItem onClick={() => handleUpdateClick(doc)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit Document
                        </ContextMenuItem>
                        <ContextMenuItem onClick={reminderCreateDocs}>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Add Subdocument
                        </ContextMenuItem>
                      </ContextMenuGroup>

                      <ContextMenuSeparator />

                      <ContextMenuSeparator />

                      <ContextMenuItem
                        onClick={() => handleDeleteClick(doc)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                        <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))
        )}
        <SidebarRail />
      </SidebarContent>
      <Dialog open={openUpdate} onOpenChange={setOpenUpdate}>
        <DialogContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Update Document</DialogTitle>
                <DialogDescription>
                  Edit the selected document's information.
                </DialogDescription>
              </DialogHeader>
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="display_order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Display Order</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select order" />
                        </SelectTrigger>
                        <SelectContent>
                          {[...Array(10)].map((_, i) => (
                            <SelectItem key={i + 1} value={(i + 1).toString()}>
                              Order {i + 1}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => {
                  const isParentSelected = !!form.watch(
                    "parent_documentation_id"
                  );
                  return (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={isParentSelected}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem
                                key={cat.category_id}
                                value={cat.category_id.toString()}
                              >
                                {cat.name}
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
                name="parent_documentation_id"
                render={({ field }) => {
                  const isCategorySelected = !!form.watch("category");
                  return (
                    <FormItem>
                      <FormLabel>Parent Documentation</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={isCategorySelected}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Parent" />
                          </SelectTrigger>
                          <SelectContent>
                            {documents.map((doc) => (
                              <SelectItem
                                key={doc.documentation_id}
                                value={doc.documentation_id.toString()}
                              >
                                {doc.title}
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
                name="is_published"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <Checkbox
                        checked={field.value ?? false}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel>Publish</FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpenUpdate(false)}
                  disabled={isPending || isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending || isLoading}>
                  {isPending || isLoading ? "Saving..." : "Save"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Document</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedDoc?.title}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpenDelete(false)}
              disabled={isPending || isLoading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={isPending || isLoading}
            >
              {isPending || isLoading ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
const MemoizeIcons = memo(() => (
  <DynamicLoadingIndicator>
    <FileText className="size-4 mr-2" />
  </DynamicLoadingIndicator>
));
