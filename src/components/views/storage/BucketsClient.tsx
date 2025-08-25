"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Folder, HardDrive, Loader2, Plus, Trash2 } from "lucide-react";
import dynamic from "next/dynamic";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Label from "../../form/Label";
import Input from "../../form/input/InputField";
import { Session } from "next-auth";
import { toast } from "sonner";
import { useCallback, useState, useTransition } from "react";
import {
  createBucketAction,
  deleteBucketAction,
} from "@/src/lib/services/server/storage-service";
import Form from "../../form/Form";
import { Col } from "../../atoms/Col";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/src/icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Constant from "@/src/constants";
interface Bucket {
  id: string;
  name: string;
  creationDate: Date;
  itemCount?: number;
  totalSize?: string;
}
const TimeAgoCell = dynamic(
  () => import("@/src/components/atoms/TimeAgoCell"),
  {
    ssr: false,
  }
);
interface BucketsClientProps {
  initialBuckets: Bucket[];
  session: Session;
}

export default function BucketsClient({
  session,
  initialBuckets,
}: BucketsClientProps) {
  const [isPending, startTransition] = useTransition();
  const [buckets, setBuckets] = useState(initialBuckets);
  const [bucket, setBucket] = useState<Bucket | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleCreateBucket = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      if (!session?.accessToken) {
        toast.error("Please log in to create a bucket");
        return;
      }

      const formData = new FormData(e.currentTarget);
      const name = formData.get("name")?.toString().trim();

      if (!name) {
        toast.error("Bucket name is required");
        return;
      }

      try {
        startTransition(async () => {
          await createBucketAction(name);
          startTransition(() => {
            setBuckets([
              ...buckets,
              {
                creationDate: new Date(),
                id: "empty",
                name,
                itemCount: 0,
                totalSize: "0 mb",
              },
            ]);
            toast.success(`Bucket "${name}" created successfully`);
          });
        });
      } catch (error: any) {
        console.error("Error creating bucket:", error);
        toast.error("Failed to create bucket", { description: error.message });
      }
    },
    [session?.accessToken, buckets]
  );
  const handleDeleteBucket = useCallback(async () => {
    if (!session?.accessToken) {
      toast.error("Please log in to delete files");
      return;
    }
    if (!bucket) {
      toast.error("Please select a bucket to delete");
      return;
    }
    startTransition(async () => {
      try {
        await deleteBucketAction(bucket.name);
        startTransition(() => {
          setBuckets(buckets.filter((b) => b.name !== bucket.name));
          setBucket(null);
          toast.success(`Bucket "${bucket.name}" deleted successfully`);
        });
      } catch (error: any) {
        console.error("Error deleting bucket:", error);
        toast.error("Failed to delete bucket", { description: error.message });
      }
    });
  }, [bucket]);

  const onDeleteSelected = useCallback((bucket: Bucket) => {
    setBucket(bucket);
    setIsOpen(true);
  }, []);
  const onDialogClose = useCallback(() => {
    setIsOpen(false);
    setBucket(null);
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center ">
        <motion.h2
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white"
        >
          <HardDrive className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          Storage Buckets
        </motion.h2>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              //   className="bg-gray-dark text-white dark:bg"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <PlusIcon className="mr-2 h-4 w-4" />
              )}
              Create Bucket
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Create Bucket</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you're done.
              </SheetDescription>
            </SheetHeader>
            <Form onSubmit={handleCreateBucket}>
              <div className="grid gap-4 py-4">
                <Col>
                  <Label htmlFor="name" className="text-right">
                    Name Bucket
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    // value="Pedro Duarte"
                    // onChange={() => null}
                    className="col-span-3"
                  />
                </Col>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button type="submit">Save changes</Button>
                </SheetClose>
              </SheetFooter>
            </Form>
          </SheetContent>
        </Sheet>
      </div>

      <AnimatePresence>
        {buckets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
          >
            <Folder className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              No buckets found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Create your first bucket to start organizing files
            </p>
            <Button variant="outline" className="mt-4 gap-2">
              <Plus className="h-4 w-4" />
              Create Bucket
            </Button>
          </motion.div>
        ) : (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            {buckets.map((bucket, index) => (
              <BucketRow
                key={bucket.id}
                bucket={bucket}
                index={index}
                onDeleteSelected={onDeleteSelected}
              />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <AlertDialog open={isOpen} onOpenChange={onDialogClose}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deleted Bucket</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to Deleted the selected Bucket? This will
              Permanently deleted the bucket and it's content.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                variant="destructive"
                onClick={handleDeleteBucket}
                disabled={isPending}
                className="gap-2"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Folder className="h-4 w-4" />
                )}
                {isPending ? "Deleted Bucket" : "Delet Bucket"}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function BucketRow({
  bucket,
  index,
  onDeleteSelected,
}: {
  bucket: Bucket;
  index: number;
  onDeleteSelected: (bucket: Bucket) => void;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
    >
      <div className="block p-4">
        <div className="flex items-center justify-between">
          <div
            // className="flex flex-row"
            className="flex flex-row  items-center gap-4 "
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <Folder className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex flex-col items-start gap-1">
              <Link href={`/dashboard/storages/${bucket.id}`}>
                <h3 className="truncate font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {bucket.name}
                </h3>
              </Link>
              <div className="flex flex-row items-center gap-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Created
                </p>
                <TimeAgoCell
                  classname="text-sm text-gray-500 dark:text-gray-400"
                  date={bucket.creationDate}
                />
              </div>
            </div>
          </div>

          {!Constant.AVAILABLE_BUCKET.includes(bucket.name) && (
            <Button
              variant="ghost"
              size="sm"
              // asChild
              onClick={() => onDeleteSelected(bucket)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Trash2 className="mr-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </motion.li>
  );
}
