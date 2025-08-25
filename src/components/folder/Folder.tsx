import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Folder as FolderIcon,
  Download,
  FileImage,
  FileAudio,
  FileText,
  Loader2,
  Trash2,
  Clipboard,
} from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import TimeAgoCell from "../atoms/TimeAgoCell";
import { toast } from "sonner";

export function FileRow({
  file,
  index,
  onDelete,
}: {
  file: any;
  index: number;
  onDelete: (id: string) => void;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  const getFileIcon = () => {
    const extension = file.name.split(".").pop()?.toLowerCase();

    if (["jpg", "jpeg", "png", "gif", "webp"].includes(extension || "")) {
      return <FileImage className="h-5 w-5 text-blue-500" />;
    }

    if (["mp3", "wav", "ogg"].includes(extension || "")) {
      return <FileAudio className="h-5 w-5 text-purple-500" />;
    }

    return <FileText className="h-5 w-5 text-gray-500" />;
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(file.id);
    } finally {
      setIsDeleting(false);
    }
  };
  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(file.url);
      toast.success("URL copied to clipboard!"); // Show success toast
    } catch (err) {
      toast.error("Failed to copy URL"); // Show error toast
    }
  };
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700">
            {getFileIcon()}
          </div>

          <a href={file.url} className="min-w-0">
            <h3 className="truncate font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {file.name}
            </h3>
            <div className="flex gap-3 mt-1">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {file.size}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Modified
              </p>
              <TimeAgoCell
                classname="text-xs text-gray-500 dark:text-gray-400"
                date={file.lastModified}
              />
            </div>
          </a>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <a
              href={file.url}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="h-4 w-4" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            // asChild
            onClick={handleDelete}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            {isDeleting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyToClipboard}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <Clipboard className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.li>
  );
}

export function FolderRow(props: { folder: any }) {
  const { folder } = props;
  return (
    <li
      key={folder.id}
      className="hover:bg-gray-750 border-b border-gray-700 px-6 py-4"
    >
      <div className="grid grid-cols-12 items-center gap-4">
        <div className="col-span-6 flex items-center">
          <Link
            href={`/dashboard/storages/${folder.id}`}
            className="flex items-center text-gray-100 hover:text-blue-400"
          >
            <FolderIcon className="mr-3" size={20} />
            {folder.name}
          </Link>
        </div>
        <div className="col-span-3 text-gray-400"></div>
        <div className="col-span-3 text-gray-400"></div>
      </div>
    </li>
  );
}
