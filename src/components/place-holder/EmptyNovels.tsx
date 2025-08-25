"use client";

import { Button } from "@/components/ui/button";
import { FileText, Plus, BookOpen, Search } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyNovelsProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  showSearchHint?: boolean;
  variant?: "default" | "minimal";
}

export const PlaceHolderEmpytList = ({
  title = "No Novels Found",
  description = "You haven't created any novel projects yet. Start your writing journey by creating your first project.",
  actionLabel = "Create New Project",
  onAction,
  showSearchHint = false,
  variant = "default",
}: EmptyNovelsProps) => {
  const variants = {
    default:
      "rounded-2xl border border-gray-200 bg-white px-5 py-12 dark:border-gray-800 dark:bg-white/[0.03]",
    minimal: "bg-transparent p-0 border-none",
  };

  return (
    <div className={variants[variant]}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center"
      >
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-blue-100/50 dark:bg-blue-900/20"></div>
          <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-purple-100/50 dark:bg-purple-900/20"></div>
          <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-gray-800">
            <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500" />
          </div>
        </div>

        {/* Title & Description */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-md text-gray-600 dark:text-gray-400">
          {description}
        </p>

        {/* Search Hint (conditional) */}
        {showSearchHint && (
          <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Search className="mr-2 h-4 w-4" />
            Try searching for something different
          </div>
        )}

        {/* Action Button */}
        {onAction && (
          <Button onClick={onAction} size="lg" className="mt-8 gap-2">
            <Plus className="h-5 w-5" />
            {actionLabel}
          </Button>
        )}

        {/* Additional Resources (only shown in default variant) */}
        {variant === "default" && (
          <div className="mt-12 w-full max-w-md">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              GETTING STARTED
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="#"
                className="group flex items-start rounded-lg border border-gray-200 p-4 transition-colors hover:border-blue-500 hover:bg-blue-50 dark:border-gray-700 dark:hover:border-blue-400 dark:hover:bg-blue-900/20"
              >
                <BookOpen className="mr-3 h-5 w-5 text-gray-400 group-hover:text-blue-500 dark:text-gray-500 dark:group-hover:text-blue-400" />
                <div className="text-left">
                  <p className="font-medium text-gray-900 dark:text-white">
                    Read Documentation
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Learn how to create great novels
                  </p>
                </div>
              </a>
              <a
                href="#"
                className="group flex items-start rounded-lg border border-gray-200 p-4 transition-colors hover:border-purple-500 hover:bg-purple-50 dark:border-gray-700 dark:hover:border-purple-400 dark:hover:bg-purple-900/20"
              >
                <BookOpen className="mr-3 h-5 w-5 text-gray-400 group-hover:text-purple-500 dark:text-gray-500 dark:group-hover:text-purple-400" />
                <div className="text-left">
                  <p className="font-medium text-gray-900 dark:text-white">
                    View Examples
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Get inspired by successful novels
                  </p>
                </div>
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
