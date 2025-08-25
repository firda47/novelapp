"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  AlertCircle,
  Clock,
  Edit,
  ChevronDown,
  ChevronUp,
  BookOpen,
  History,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { SubmissionHistoryResponse } from "@/src/lib/dtos/novel-dto";
import {
  useSetSubmissionHistory,
  useSubmissionHistory,
} from "@/src/context/SubmissionContext";
import dynamic from "next/dynamic";
import { defaultText } from "@/src/utils/text";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import { Card, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface SubmissionHistoryProps {
  history: SubmissionHistoryResponse;
  className?: string;
}

const statusConfig = {
  submitted: {
    icon: <Clock className="w-4 h-4" />,
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    label: "Submitted",
  },
  approved: {
    icon: <Check className="w-4 h-4" />,
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    label: "Approved",
  },
  rejected: {
    icon: <X className="w-4 h-4" />,
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    label: "Rejected",
  },
  pending_revision: {
    icon: <Edit className="w-4 h-4" />,
    color:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    label: "Revision Needed",
  },
  in_review: {
    icon: <AlertCircle className="w-4 h-4" />,
    color:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    label: "In Review",
  },
  none: {
    icon: null,
    color: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
    label: "Not Submitted",
  },
};

export function SubmissionHistory({
  history,
  className,
}: SubmissionHistoryProps) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };
  // console.log("history", history);
  return (
    <motion.div
      className={`rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden ${className} relative`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="flex flex-col"
        whileHover={{ backgroundColor: "rgba(249, 250, 251, 0.5)" }}
      >
        <div
          className="flex items-center justify-between p-4 cursor-pointer"
          onClick={toggleExpand}
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${statusConfig[history.submission_status].color}`}
            >
              {statusConfig[history.submission_status].icon}
              {statusConfig[history.submission_status].label}
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              <RelativeTimeCard date={history.submitted_at} />
            </span>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {expanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </motion.div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-3">
                {/* Submission Notes */}

                <motion.div
                  className="mb-4"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">
                        Y
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            You
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            <RelativeTimeCard date={history.submitted_at} />
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {defaultText(
                            history.submission_notes,
                            "No notes Provided"
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Reviews */}
                <div className="space-y-4">
                  {history.reviews &&
                    history.reviews.map((review, index) => {
                      return (
                        <motion.div
                          key={review.review_id}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                        >
                          <div className="flex-shrink-0 mt-1">
                            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-sm font-medium">
                              R
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    Reviewer
                                  </span>
                                  <div
                                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${statusConfig[review.status].color}`}
                                  >
                                    {statusConfig[review.status].icon}
                                    {statusConfig[review.status].label}
                                  </div>
                                </div>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                  <RelativeTimeCard date={review.created_at} />
                                </span>
                              </div>
                              {review.notes && (
                                <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                                  {review.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

interface SubmissionHistoryListProps {
  histories: SubmissionHistoryResponse[];
}

export function SubmissionHistoryList({
  histories,
}: SubmissionHistoryListProps) {
  const getterHistory = useSubmissionHistory();
  const setterHistory = useSetSubmissionHistory();
  useEffect(() => {
    // startTransition(() => {
    // });
    setterHistory(histories);
  }, [setterHistory, histories]);
  // if (isPending) {
  //   return <SubmissionHistorySkeleton />;
  // }
  return (
    <div>
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-2 w-full"> */}
      <div className="">
        {getterHistory.length > 0 ? (
          <div className="flex flex-col space-y-4 mt-4 md:mt-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <History className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Submission History
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  All History of your submissions are listed here
                </p>
                <Separator className="mt-2" />
              </div>
            </div>
            <div className="space-y-2">
              {getterHistory.map((history, index) => (
                <SubmissionHistory key={index} history={history} />
              ))}
            </div>
          </div>
        ) : (
          <PlaceHolderEmpytList
            title="Submission History Unavailable"
            description="You currently have no submission history. Please submit your work to begin tracking your progress."
            variant="minimal"
          />
        )}
      </div>
    </div>
  );
}
