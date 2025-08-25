"use client";

import { useMemo } from "react";

import { SessionProps } from "@/src/types";
import { ResponsiveButton } from "../../atoms/responsive-button";
import { useDocumentationContext } from "@/src/context/DocumentationContext";
import { useActionContext } from "@/src/context/ActionContext";
import { Save } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
type SaveDocProps = {
  docId: number;
  formData: {
    title: string;
    slug: string;
    content: string;
    display_order: number;
    is_published: boolean;
    parent_documentation_id?: number;
    source_category_id?: number;
  };
};

export default function SaveDoc({}: SessionProps) {
  const { triggerAction } = useActionContext();
  const { isLoading } = useDocumentationContext();

  const btnText = useMemo(
    () => (isLoading ? "Saving..." : "Save"),
    [isLoading]
  );
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <ResponsiveButton
          variant="default"
          disabled={isLoading}
          icon={<Save className="h-4 w-4" />}
          hoverContent={
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">
                {isLoading ? "Saving in progress..." : "Save Document"}
              </h4>
              <p className="text-sm">
                {isLoading
                  ? "Please wait while we save your changes"
                  : "Save all current changes to this document"}
              </p>
            </div>
          }
        >
          {btnText}
        </ResponsiveButton>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            Every change you make will be immediately reflected on the
            documentation display. Please make sure you have double-checked
            everything carefully and professionally.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={triggerAction} disabled={isLoading}>
            {isLoading ? "Saving..." : "Confirm"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// const formSchema = z
//   .object({
//     title: z.string().min(1, { message: "Title is required." }),
//     slug: z.string().min(1, { message: "Slug is required." }),
//     display_order: z.string().min(1, { message: "Display order is required." }),
//     category: z.string().optional(),
//     parent_documentation_id: z.string().optional(),
//   })
//   .refine(
//     (data) =>
//       (data.category && !data.parent_documentation_id) ||
//       (!data.category && data.parent_documentation_id),
//     {
//       message:
//         "Either Category or Parent Documentation must be selected, not both.",
//       path: ["category"],
//     }
//   );

// type FormValues = z.infer<typeof formSchema>;

// export default function SaveDoc({ session }: SessionProps) {
//   const { activeDoc, updateDoc, isLoading, documents } =
//     useDocumentationContext();
//   const { triggerAction } = useActionContext();
//   const { categories } = useDocumentationCategoryContext();
//   const [isPending, startTransition] = useTransition();
//   const [open, setOpen] = useState(false);
//   const [isSavingContent, setIsSavingContent] = useState(false);

//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       title: activeDoc?.title || "",
//       slug: activeDoc?.slug || "",
//       display_order: activeDoc?.display_order?.toString() || "1",
//       category: activeDoc?.source_category_id?.toString() || "",
//       parent_documentation_id:
//         activeDoc?.parent_documentation_id?.toString() || "",
//     },
//   });

//   const onSubmit = useCallback(
//     async (values: FormValues) => {
//       if (!session?.accessToken || !activeDoc?.documentation_id) {
//         toast.error("Invalid session or document.");
//         return;
//       }

//       // Jalankan triggerAction dan tunggu sampai `editor.save()` selesai
//       setIsSavingContent(true);
//       try {
//         await triggerAction?.();
//       } catch (err) {
//         console.error("Failed to save editor content", err);
//         toast.error("Failed to save editor content.");
//         setIsSavingContent(false);
//         return;
//       }
//       setIsSavingContent(false);

//       const parent_documentation_id =
//         values.parent_documentation_id && values.parent_documentation_id !== "0"
//           ? Number(values.parent_documentation_id)
//           : undefined;

//       const source_category_id =
//         values.category && values.category !== "0"
//           ? Number(values.category)
//           : undefined;

//       startTransition(async () => {
//         await updateDoc(
//           activeDoc.documentation_id,
//           {
//             title: values.title.trim(),
//             slug: values.slug.trim(),
//             content: activeDoc.content, // sekarang sudah terupdate dari triggerAction
//             display_order: Number(values.display_order),
//             source_category_id,
//             is_published: activeDoc.is_published,
//             parent_documentation_id,
//           },
//           session.accessToken!
//         );
//         setOpen(false); // Tutup dialog jika berhasil
//       });
//     },
//     [activeDoc, session?.accessToken, form, triggerAction, updateDoc]
//   );

//   useEffect(() => {
//     if (activeDoc) {
//       form.reset({
//         title: activeDoc.title || "",
//         slug: activeDoc.slug || "",
//         display_order: activeDoc.display_order?.toString() || "1",
//         category: activeDoc.source_category_id?.toString() || "",
//         parent_documentation_id:
//           activeDoc.parent_documentation_id?.toString() || "",
//       });
//     }
//   }, [activeDoc?.content, form]);

//   useEffect(() => {
//     const subscription = form.watch((value, { name }) => {
//       if (name === "category" && value.category) {
//         form.setValue("parent_documentation_id", "");
//       }
//       if (name === "parent_documentation_id" && value.parent_documentation_id) {
//         form.setValue("category", "");
//       }
//     });
//     return () => subscription.unsubscribe();
//   }, [form]);

//   const btnText = useMemo(
//     () => (isLoading || isPending ? "Saving..." : "Save"),
//     [isLoading, isPending]
//   );
//   console.log("ACTIVE DOC FROM SAVE DOC BUTTON", activeDoc);
//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button variant="default" disabled={isPending}>
//           {btnText}
//         </Button>
//       </DialogTrigger>

//       <DialogContent>
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)}>
//             <DialogHeader>
//               <DialogTitle>Edit Document</DialogTitle>
//               <DialogDescription>
//                 Update the current document information.
//               </DialogDescription>
//             </DialogHeader>

//             <div className="grid gap-4 py-4">
//               <FormField
//                 control={form.control}
//                 name="title"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Title</FormLabel>
//                     <FormControl>
//                       <Input {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="slug"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Slug</FormLabel>
//                     <FormControl>
//                       <Input {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="display_order"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Display Order</FormLabel>
//                     <FormControl>
//                       <Select
//                         value={field.value}
//                         onValueChange={field.onChange}
//                       >
//                         <SelectTrigger className="w-full">
//                           <SelectValue placeholder="Display Order" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {[...Array(10)].map((_, i) => (
//                             <SelectItem key={i} value={(i + 1).toString()}>
//                               Order {i + 1}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="parent_documentation_id"
//                 render={({ field }) => {
//                   const isCategorySelected = !!form.watch("category");
//                   return (
//                     <FormItem>
//                       <FormLabel>Parent Documentation</FormLabel>
//                       <FormControl>
//                         <Select
//                           onValueChange={field.onChange}
//                           value={field.value}
//                           disabled={isCategorySelected}
//                         >
//                           <SelectTrigger className="w-full">
//                             <SelectValue placeholder="Parent Documentation" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             {documents.map((doc) => (
//                               <SelectItem
//                                 value={doc.documentation_id.toString()}
//                                 key={doc.documentation_id}
//                               >
//                                 {doc.title}
//                               </SelectItem>
//                             ))}
//                           </SelectContent>
//                         </Select>
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   );
//                 }}
//               />
//               <FormField
//                 control={form.control}
//                 name="category"
//                 render={({ field }) => {
//                   const isParentSelected = !!form.watch(
//                     "parent_documentation_id"
//                   );
//                   return (
//                     <FormItem>
//                       <FormLabel>Category</FormLabel>
//                       <FormControl>
//                         <Select
//                           onValueChange={field.onChange}
//                           value={field.value}
//                           disabled={isParentSelected}
//                         >
//                           <SelectTrigger className="w-full">
//                             <SelectValue placeholder="Select Category" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             {categories.map((cat) => (
//                               <SelectItem
//                                 value={cat.category_id.toString()}
//                                 key={cat.category_id}
//                               >
//                                 {cat.name}
//                               </SelectItem>
//                             ))}
//                           </SelectContent>
//                         </Select>
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   );
//                 }}
//               />
//             </div>

//             <DialogFooter>
//               <Button variant="destructive" onClick={() => form.reset()}>
//                 Reset
//               </Button>
//               <Button type="submit" disabled={isLoading || isPending}>
//                 Save
//               </Button>
//             </DialogFooter>
//           </form>
//         </Form>
//       </DialogContent>
//     </Dialog>
//   );
// }
