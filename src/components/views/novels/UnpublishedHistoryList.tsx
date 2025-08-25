"use client";
import { UnpublishHistoryResponse } from "@/src/lib/dtos/novel-dto";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface UnpublishHistoryTimelineProps {
  items: UnpublishHistoryResponse[];
}

/**
 * Returns the descriptive message for a given status.
 * @param status - one of the Status enum values
 * @returns descriptive string message
 */
export function getStatusMessage(
  status: UnpublishHistoryResponse["status"]
): string {
  switch (status) {
    case "pending_unpublished":
      return "Unpublished Pending Request";
    case "processed_unpublished":
      return "Unpublished Approved";
    case "rejected_unpublished":
      return "Unpublished Rejected";
    case "approved_unpublished":
      return "Unpublished Processed";
    case "republished_unpublished":
      return " Republished";
    default:
      return "Unknown Status";
  }
}

const UnpublishHistoryTimeline = ({ items }: UnpublishHistoryTimelineProps) => {
  return (
    <ol className="relative border-s border-gray-200 dark:border-gray-700">
      {items.map((item, index) => (
        <TimelineItem key={item.request_id} item={item} index={index} />
      ))}
    </ol>
  );
};

interface TimelineItemProps {
  item: UnpublishHistoryResponse;
  index: number;
}

const TimelineItem = ({ item, index }: TimelineItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const statusColors = {
    pending_unpublished: "bg-yellow-500",
    approved_unpublished: "bg-blue-500",
    rejected_unpublished: "bg-red-500",
    processed_unpublished: "bg-green-500",
    republished_unpublished: "bg-purple-500",
  };

  return (
    <motion.li
      className="relative mb-10 ms-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      {/* Timeline dot */}
      <div
        className={`absolute w-3 h-3 ${statusColors[item.status]} rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900`}
      ></div>

      {/* Expand/collapse toggle icon */}
      {item.reviews.length > 0 && (
        <div
          className="absolute right-0 top-0 cursor-pointer"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          <ChevronDown
            className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </div>
      )}

      {/* Main content */}
      <time className="ml-2 mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
        {formatDate(item.requested_at)}
      </time>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {/* Unpublish Request #{index + 1} */}

        {"#" + (index + 1) + " " + getStatusMessage(item.status)}
      </h3>
      <p className="text-base font-normal text-gray-500 dark:text-gray-400">
        {item.reason}
      </p>

      {/* Review collapsible section */}
      {item.reviews.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isExpanded ? 1 : 0,
            height: isExpanded ? "auto" : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {isExpanded && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Review Details
              </h4>
              {item.reviews.map((review) => (
                <div key={review.review_id} className="mb-3 last:mb-0">
                  <div className="flex items-center mb-1">
                    <span
                      className={`w-2 h-2 ${statusColors[review.status]} rounded-full mr-2`}
                    ></span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {formatDate(review.created_at)}
                    </span>
                  </div>
                  {review.comment && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 pl-4">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </motion.li>
  );
};

export default UnpublishHistoryTimeline;
