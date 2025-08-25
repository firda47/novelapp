"use client";
import { useCallback, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Send, AlertCircle, BookA } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  FormItem,
  FormLabel,
  FormDescription,
  FormControl,
} from "@/components/ui/form";
import TextArea from "../../form/input/TextArea";
import Switch from "../../form/switch/Switch";
import { ChapterDetail } from "@/src/lib/dtos/novel-dto";

interface ChapterActionFormProps {
  chapters: ChapterDetail[];
  onSubmit?: (data: {
    chapters: { chapter_id: number; is_published: boolean }[];
    reason: string;
  }) => Promise<void>;
  debounce: <T extends (...args: any[]) => void>(
    fn: T,
    delay: number
  ) => (...args: Parameters<T>) => void;
}

export function ChapterActionForm({
  chapters,
  onSubmit,
  debounce,
}: ChapterActionFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [chapterStatus, setChapterStatus] = useState<Record<number, boolean>>(
    () =>
      chapters.reduce(
        (acc, chapter) => ({
          ...acc,
          [chapter.chapter_id]: chapter.is_published,
        }),
        {}
      )
  );
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Memoize sorted chapters for better performance
  const sortedChapters = useMemo(() => {
    return [...chapters].sort((a, b) => a.chapter_id - b.chapter_id);
  }, [chapters]);

  const toggleChapterStatus = useCallback((chapterId: number) => {
    setChapterStatus((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  }, []);

  const hasChanges = useMemo(() => {
    return chapters.some(
      (chapter) => chapter.is_published !== chapterStatus[chapter.chapter_id]
    );
  }, [chapters, chapterStatus]);

  const changedChapters = useMemo(() => {
    return chapters.filter(
      (chapter) => chapter.is_published !== chapterStatus[chapter.chapter_id]
    );
  }, [chapters, chapterStatus]);

  const handleSubmit = async () => {
    if (!hasChanges) {
      setError(
        "No changes detected. Please modify chapter statuses to submit."
      );
      return;
    }
    if (!reason.trim()) {
      setError("Please provide a reason for the changes");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      onSubmit &&
        (await onSubmit({
          chapters: changedChapters.map((chapter) => ({
            chapter_id: chapter.chapter_id,
            is_published: chapterStatus[chapter.chapter_id],
          })),
          reason: reason.trim(),
        }));
    } catch (err) {
      setError("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const debounceUpdate = useCallback(
    debounce((text: string) => {
      setReason(text);
    }, 500),
    [debounce]
  );

  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-full bg-primary/10">
          <BookA className="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Chapter Publication Management
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Update chapter publication status
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Chapters ({chapters.length})</h3>
        <div className="grid gap-2 max-h-96 overflow-y-auto p-2 border rounded-lg">
          {sortedChapters.map((chapter) => (
            <div
              key={chapter.chapter_id}
              className="flex flex-row items-center justify-between rounded-lg border p-4 hover:bg-accent/50"
            >
              <div className="space-y-0.5">
                <Label className="text-base">{chapter.chapter_title}</Label>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    chapterStatus[chapter.chapter_id]
                      ? "default"
                      : "destructive"
                  }
                >
                  {chapterStatus[chapter.chapter_id]
                    ? "Published"
                    : "Unpublished"}{" "}
                </Badge>
                <Switch
                  id={`status-${chapter.chapter_id}`}
                  defaultChecked={chapterStatus[chapter.chapter_id]}
                  onChange={() => toggleChapterStatus(chapter.chapter_id)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.01 }}
        className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
      >
        <div className="flex items-center gap-2">
          <Label>Reason for changes</Label>
          {error && <AlertCircle className="h-4 w-4 text-destructive" />}
        </div>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TextArea
              onChange={(e) => debounceUpdate(e)}
              rows={4}
              placeholder="Explain why you're changing these chapter statuses..."
              className="resize-none"
            />
            {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={!isSubmitting ? { scale: 1.01 } : {}}
        whileTap={!isSubmitting ? { scale: 0.99 } : {}}
      >
        <Button
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={isSubmitting || !hasChanges}
          variant="default"
        >
          {isSubmitting ? (
            "Processing..."
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Submit Changes
            </>
          )}
        </Button>
      </motion.div>
    </Card>
  );
}
