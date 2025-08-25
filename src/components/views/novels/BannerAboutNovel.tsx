"use client";
import { memo } from "react";
import ComponentCard from "../../common/ComponentCard";
import { motion } from "framer-motion";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
import {
  BookOpenCheck,
  Calendar,
  CalendarPlus2,
  FileText,
  Globe,
  List,
  RefreshCcw,
  Tags,
} from "lucide-react";
import Label from "../../form/Label";

import Link from "next/link";
import Button from "../../ui/button/Button";
import { Session } from "next-auth";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { truncateText } from "@/src/utils/text";
import dynamic from "next/dynamic";
import Span from "../../atoms/Span";
const TimeAgoCell = dynamic(
  () => import("@/src/components/atoms/TimeAgoCell"),
  {
    ssr: false,
  }
);

export const BannerAboutNovel = memo(
  ({ session, novel }: { session: Session; novel: NovelDetailResponse }) => {
    const {
      country_code,
      created_at,

      genres,

      total_chapters,
      novel_id,
      total_words,
      rate_age,
      submission_status,
    } = novel;
    return (
      <ComponentCard
        title="About Novel"
        className="relative  mt-6"
        icon={
          <motion.div
            initial={{ rotate: -15 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <DynamicLoadingIndicator>
              <BookOpenCheck className="size-5 text-blue-600 dark:text-blue-400" />
            </DynamicLoadingIndicator>
          </motion.div>
        }
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="space-y-4"
        >
          {/* Language */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <Globe className="size-4 text-gray-400" />
              Language
            </Label>
            <Span>{country_code.toUpperCase()}</Span>
          </motion.div>

          {/* Created Date */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <Calendar className="size-4 text-gray-400" />
              Created
            </Label>
            <Span>
              <TimeAgoCell date={created_at} />
            </Span>
          </motion.div>

          {/* Genres */}
          {genres && (
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
            >
              <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
                <Tags className="size-4 text-gray-400" />
                Genre
              </Label>
              <Span>
                {truncateText(genres.map((genre) => genre.name).join(", "), 12)}
              </Span>
            </motion.div>
          )}

          {/* Last Updated */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <RefreshCcw className="size-4 text-gray-400" />
              Last Updated
            </Label>
            <Span>
              <TimeAgoCell date={created_at} />
            </Span>
          </motion.div>

          {/* Chapters */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <List className="size-4 text-gray-400" />
              Chapters
            </Label>
            <Span>{total_chapters} Chapters</Span>
          </motion.div>

          {/* Words */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <FileText className="size-4 text-gray-400" />
              Words
            </Label>
            <Span> {total_words?.toLocaleString() ?? "0"} Words</Span>
          </motion.div>
          {/* Words */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700"
          >
            <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <CalendarPlus2 className="size-4 text-gray-400" />
              Rate Age
            </Label>
            <Span> {rate_age?.toLocaleString() ?? "18"} ++</Span>
          </motion.div>

          {/* Reading Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-4 relative z-9999999"
          >
            <Link
              href={`/dashboard/novels/${session?.user.user_id}/${novel_id}/reading${submission_status === "in_review" ? "?submission_ref=in_review" : ""}`}
            >
              <Button
                size="md"
                className="w-full relative"
                variant="outline"
                startIcon={<BookOpenCheck className="size-4" />}
              >
                Start Reading
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </ComponentCard>
    );
  }
);
