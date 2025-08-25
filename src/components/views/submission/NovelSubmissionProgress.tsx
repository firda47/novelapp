"use client";

import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import Alert from "../../ui/alert/Alert";
import { cn } from "@/lib/utils";
import { NovelDetailWithForm } from "../novels/NovelDetail";
import NovelAlert from "../../atoms/NovelAlert";
import { memo } from "react";

interface SubmissionProgressProps {
  novel: NovelDetailWithForm | null;
  className?: string;
  children?: React.ReactNode;
  role: "admin" | "user" | "official" | "creator";
}

export const NovelSubmissionProgress = ({
  novel,
  className,
  children,
  role,
}: SubmissionProgressProps) => {
  if (!novel) {
    return (
      <div className={className}>
        <Alert
          variant="info"
          title="No Novel Data"
          message="Please select or create a novel to view submission progress"
        />
      </div>
    );
  }

  // Calculate completion percentage (example criteria)
  const calculateCompletion = () => {
    let completed = 0;
    const totalCriteria = 6; // Adjust based on your actual requirements

    if (novel.title) completed++;
    if (novel.description && novel.description.length > 100) completed++;
    if (novel.cover) completed++;
    if (novel.total_chapters > 4) completed++;
    if (novel.set_genres.length >= 1) completed++;
    if (novel.rate_age) completed++;

    return Math.min(Math.round((completed / totalCriteria) * 100), 100);
  };

  const completionPercentage = calculateCompletion();
  const isComplete = completionPercentage === 100;

  // Determine what's missing
  const getMissingRequirements = () => {
    const missing = [];
    if (!novel.title) missing.push("Title");
    if (!novel.description || novel.description.length <= 100)
      missing.push("Detailed description (min 100 chars)");
    if (!novel.cover) missing.push("Cover image");
    if (novel.total_chapters <= 4) missing.push("At least 4 chapter");
    if (novel.genres.length < 1) missing.push("At least one genre");
    if (!novel.rate_age) missing.push("Age rating");

    return missing;
  };

  const missingRequirements = getMissingRequirements();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("space-y-4", className)}
    >
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-start justify-between">
          <TaglineHeader role={role} isComplete={isComplete} />
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              {completionPercentage}%
            </span>
            {isComplete ? (
              <CheckCircle className="h-6 w-6 text-green-500" />
            ) : (
              <AlertTriangle className="h-6 w-6 text-yellow-500" />
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 0.8, type: "spring" }}
              className={cn(
                "absolute left-0 top-0 h-full rounded-full",
                isComplete ? "bg-green-500" : "bg-blue-500"
              )}
            />
          </div>
        </div>

        {/* Requirements List */}
        <div className="mt-6 space-y-3">
          {[
            {
              name: "Title",
              completed: !!novel.title,
              description: "A captivating title for your novel",
            },
            {
              name: "Rate Age",
              completed: !!novel.rate_age,
              description: "Age rating for your novel",
            },
            {
              name: "Description",
              completed: !!novel.description && novel.description.length > 100,
              description: "Detailed description (min 100 characters)",
            },
            {
              name: "Cover Image",
              completed: !!novel.cover,
              description: "Eye-catching cover artwork",
            },
            {
              name: "Chapters",
              completed: novel.total_chapters >= 4,
              description: "At least have 4  chapter",
            },
            {
              name: "Genres",
              completed: novel.set_genres.length >= 1,
              description: "At least one genre selected",
            },
          ].map((requirement, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={cn(
                  "mt-0.5 flex h-5 w-5 items-center justify-center rounded-full",
                  requirement.completed
                    ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"
                )}
              >
                {requirement.completed ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-current" />
                )}
              </div>
              <div>
                <p
                  className={cn(
                    "text-sm font-medium",
                    requirement.completed
                      ? "text-gray-900 dark:text-white"
                      : "text-gray-700 dark:text-gray-300"
                  )}
                >
                  {requirement.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {requirement.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          {isComplete ? (
            <>
              <div className="space-y-2">
                {/* <Alert
                  variant="success"
                  title="Ready to Submit!"
                  message="Your novel meets all submission requirements."
                  showLink
                  linkText="Submit Now"
                  linkHref={`/novels/${novel.novel_id}/submit`}
                /> */}
                <NovelAlert novel={novel} role={role} />
                {children}
              </div>
            </>
          ) : (
            <Alert
              variant="warning"
              title={`${missingRequirements.length} Requirements Missing`}
              message={`Complete ${missingRequirements.length} more ${missingRequirements.length === 1 ? "requirement" : "requirements"} to submit your novel`}
              // className="mt-6"
            >
              <div className="mt-2 space-y-1">
                {missingRequirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <ChevronRight className="h-3 w-3 text-yellow-600 dark:text-yellow-400" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </Alert>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const TaglineHeader = memo(
  ({
    role,
    isComplete,
  }: {
    isComplete: boolean;
    role: UserDynamicResponse["role"];
  }) => (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Submission Progress
      </h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {isComplete
          ? role !== "user" && role !== "creator"
            ? "This novel is ready to review!"
            : "Your novel is ready to submit!"
          : role !== "user" && role !== "creator"
            ? "This novel is not complete to review"
            : "Complete these requirements to submit your novel"}
      </p>
    </div>
  )
);
