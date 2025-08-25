"use client";

import {
  ChapterCoin,
  ChapterDetail,
  CustomSchaduleChapterRequest,
  NovelDetailResponse,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
} from "@/src/lib/dtos/novel-dto";
import { ReviewStatus } from "@/src/types/novel";
import { useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import TextArea from "../../form/input/TextArea";
import Label from "../../form/Label";
import CoinInput from "../../form/input/CoinInput";
import Input from "../../form/input/InputField";
import Button from "../../ui/button/Button";
import {
  Send,
  FileAudio,
  BookOpen,
  Settings,
  CalendarClock,
  X,
} from "lucide-react";
import { Session } from "next-auth";

import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import Constant from "@/src/constants";
import { useSubmissionHistory } from "@/src/context/SubmissionContext";
import { reviewSubmissionAction } from "@/src/lib/action/novel-action";
import { Button as Btn } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import Switch from "../../form/switch/Switch";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { DatePickerWithPresets } from "@/components/ui/date-preset";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import { useDebounce } from "@/src/hooks/useDebounce";

interface AdminReviewFormProps {
  novelId: string;
  payload: NovelDetailResponse;
  chapters: ChapterDetail[]; // List of chapters with chapter_id
  onReviewSubmitted: (
    status: ReviewSubmissionResponse,
    notes: string,
    submissionID: number
  ) => void;
  isAlreadyReviewed: boolean;
  session: Session;
  novelTitle: string;
}

interface FormState {
  status: ReviewStatus;
  notes: string;
  audio_synopsis: string;
  chapter_coins: ChapterCoin[];

  interval?: "daily" | "weekly" | "custom";
  chapter_ids?: number[];
  custom_schadules?: CustomSchaduleChapterRequest[];
  enabled_schadules_published: boolean;
}

// Custom hook for form state management
const useReviewForm = (initialState: FormState) => {
  const [form, setForm] = useState<FormState>(initialState);

  const updateField = useCallback(
    <K extends keyof FormState>(field: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  return { form, updateField };
};

// Form validation
const validateForm = (
  form: FormState,
  chapters: { chapter_id: number }[]
): { isValid: boolean; error?: string } => {
  if (!form.notes.trim()) {
    return { isValid: false, error: "Please provide review notes" };
  }
  if (
    form.status === "approved" &&
    form.chapter_coins.length !== chapters.length
  ) {
    return { isValid: false, error: "Please set coins for all chapters" };
  }
  return { isValid: true };
};

export default function AdminReviewForm({
  novelId,
  payload,
  chapters,
  onReviewSubmitted,
  session,
  isAlreadyReviewed,
  novelTitle,
}: AdminReviewFormProps) {
  const [isSubmitting, startTransition] = useTransition();
  const submissions = useSubmissionHistory();
  const [isReviewed, setIsReviewed] = useState(isAlreadyReviewed);
  const [isExpanded, setIsExpanded] = useState(false);
  const { debounce } = useDebounce();
  // Initialize form state
  const { form, updateField } = useReviewForm({
    status: "approved",
    notes: "",
    audio_synopsis: "",
    chapter_coins: chapters.map((ch) => ({
      chapter_id: ch.chapter_id,
      coins: 0,
    })),
    chapter_ids: [],
    interval: "daily",
    enabled_schadules_published: false,
    custom_schadules: [],
  });

  const handleStatusChange = useCallback(
    (newStatus: ReviewStatus) => {
      updateField("status", newStatus);
      if (newStatus === "rejected") {
        setIsExpanded(true);
      }
    },
    [updateField]
  );

  // Handle chapter coins change
  const handleChapterCoinsChange = useCallback(
    (chapter_coins: ChapterCoin[]) => {
      // console.log("🚀 ~ AdminReviewForm ~ chapter_coins:", chapter_coins);
      updateField("chapter_coins", chapter_coins);
    },
    [updateField]
  );
  const debounceUpdate = debounce((value: any) => {
    updateField("notes", value);
  }, 500);
  const handleSubmit = useCallback(async () => {
    if (isReviewed) {
      toast.error("This submission has already been reviewed");
      return;
    }

    // Validate form
    const validation = validateForm(form, chapters);
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    // Additional validation for custom schedules
    // Additional validation for custom schedules
    if (
      form.status === "approved" &&
      form.enabled_schadules_published &&
      form.interval === "custom"
    ) {
      // Cek apakah ada tanggal yang kosong
      if (form.custom_schadules?.some((s) => !s.custom_date)) {
        toast.error(
          "Please set dates for all selected chapters in custom schedule"
        );
        return;
      }

      // Cek apakah ada tanggal yang <= hari ini
      const today = new Date();
      today.setHours(0, 0, 0, 0); // reset ke awal hari

      const hasInvalidDate = form.custom_schadules?.some((s) => {
        if (!s.custom_date) return false;
        const selectedDate = new Date(s.custom_date);
        selectedDate.setHours(0, 0, 0, 0);
        return selectedDate <= today;
      });

      if (hasInvalidDate) {
        toast.error("All custom dates must be greater than today");
        return;
      }
    }

    startTransition(async () => {
      try {
        const lastSubmission = submissions.sort((a, b) => {
          return (
            new Date(b.submitted_at).getTime() -
            new Date(a.submitted_at).getTime()
          );
        })[0];
        const submissionId = lastSubmission
          ? lastSubmission.submission_id
          : null;

        if (!submissionId) {
          toast.error(
            "Failed to submit review cause cannot find submission id"
          );
          return;
        }

        // Prepare the data according to schema
        const data: ReviewSubmissionRequest = {
          status: form.status as "approved" | "rejected",
          notes: form.notes,
          chapter_coins:
            form.status === "approved" ? form.chapter_coins : undefined,
          audio_synopsis: form.audio_synopsis || undefined,
          ...(form.status === "approved" &&
            form.enabled_schadules_published && {
              publish_schedule: {
                interval: form.interval!,
                ...(form.interval === "custom"
                  ? {
                      // Filter out any schedules without dates
                      custom_schadules: form.custom_schadules
                        ?.filter((s) => s.chapter_id && s.custom_date)
                        .map((s) => ({
                          chapter_id: s.chapter_id,
                          custom_date: s.custom_date!,
                        })),
                      chapter_ids: form.custom_schadules
                        ?.map((s) => s.chapter_id)
                        .filter((id): id is number => id !== undefined),
                    }
                  : {
                      // For daily/weekly, just use the chapter_ids
                      chapter_ids: form.chapter_ids,
                    }),
              },
            }),
        };

        console.log("Submitting data:", data);

        const response = await reviewSubmissionAction(
          Number(submissionId),
          data,
          session
        );
        startTransition(() => {
          if (response?.status !== "success" || !response.payload.data) {
            toast.error(
              response?.payload.errors?.[0]?.message ||
                "Failed to submit review"
            );
            return;
          }

          onReviewSubmitted(response.payload.data, form.notes, submissionId);
          setIsReviewed(true);
          toast.success(`Review ${form.status} submitted successfully`);
        });
      } catch (error: any) {
        toast.error(error.message || "Failed to submit review");
      }
    });
  }, [form, chapters, submissions, onReviewSubmitted, isReviewed, session]);
  return (
    <JustLayout>
      <div className="mt-6 space-y-6">
        {/* Status Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Review Decision
          </Label>
          <div className="flex gap-3">
            {Constant.STATUS_REVIEW_OPTIONS.map((option) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() => handleStatusChange(option.value)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting || isReviewed}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-lg p-3 text-sm font-medium transition-colors",
                  form.status === option.value
                    ? `${option.bgColor} ${option.color} shadow-inner`
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600",
                  (isSubmitting || isReviewed) &&
                    "opacity-50 cursor-not-allowed"
                )}
              >
                <option.icon className="h-4 w-4" />
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Approval Settings */}
        {form.status === "approved" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-700/30">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <Settings className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Publication Settings
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Configure chapter pricing and audio options
                  </p>
                </div>
              </div>

              <div
                className={cn(
                  "mt-4 space-y-4",
                  !form.enabled_schadules_published
                )}
              >
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Chapter Pricing ({chapters.length} chapters)
                  </Label>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    Set coin values for each chapter (0-50 coins)
                  </p>
                  <CoinInput
                    chapters={chapters}
                    onChange={handleChapterCoinsChange}
                    defaultCoinValue={0}
                    minCoinPerChapter={0}
                    maxCoinPerChapter={50}
                    disabled={isSubmitting || isReviewed}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Audio Synopsis (Optional)
                  </Label>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    URL to the audio version of the synopsis
                  </p>
                  <motion.div className="relative">
                    <Input
                      type="url"
                      onChange={(e) =>
                        updateField("audio_synopsis", e.target.value)
                      }
                      defaultValue={payload.audio_synopsis}
                      disabled={isSubmitting || isReviewed}
                      placeholder="https://example.com/audio-synopsis.mp3"
                      className="pl-[62px]"
                    />
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
                      <FileAudio className="h-4 w-4 text-gray-400" />
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
            {/* && "pointer-events-none opacity-50" */}
            {/* DISINIIII */}
            <ScheduleForm
              chapters={chapters}
              form={{
                interval: form.interval,
                chapter_ids: form.chapter_ids,
                custom_schadules: form.custom_schadules,
                enabled_schadules_published: form.enabled_schadules_published,
              }}
              updateField={updateField}
              isSubmitting={isSubmitting}
              isReviewed={isReviewed}
            />
          </motion.div>
        )}

        {/* Review Notes */}
        <div className="space-y-3">
          <motion.button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.01 }}
            className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            <div className="flex items-center gap-2">
              <span>Review Notes</span>
              {form.notes && (
                <span className="h-2 w-2 rounded-full bg-blue-500" />
              )}
            </div>
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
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
                  onChange={debounceUpdate}
                  rows={6}
                  value={form.notes}
                  disabled={isSubmitting || isReviewed}
                  placeholder="Provide constructive feedback for the author..."
                  className="w-full rounded-lg border-gray-300 bg-white px-4 py-3 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {form.status === "approved"
                    ? "Consider including praise and suggestions for improvement"
                    : "Please provide clear reasons for rejection and improvement suggestions"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <motion.div
          whileHover={!isSubmitting && !isReviewed ? { scale: 1.01 } : {}}
          whileTap={!isSubmitting && !isReviewed ? { scale: 0.99 } : {}}
        >
          <Button
            size="full"
            onClick={handleSubmit}
            startIcon={<Send className="h-4 w-4" />}
            isLoading={isSubmitting}
            disabled={isSubmitting || isReviewed}
            className={cn(
              "rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
              (isSubmitting || isReviewed) && "opacity-50 cursor-not-allowed"
            )}
          >
            {isReviewed ? "Already Reviewed" : "Submit Review"}
          </Button>
        </motion.div>
      </div>
    </JustLayout>
  );
}

interface ScheduleTab {
  value: "daily" | "weekly" | "custom";
  label: string;
  description: string;
}

const scheduleTabs: ScheduleTab[] = [
  {
    value: "daily",
    label: "Daily",
    description: "Publish one chapter per day automatically",
  },
  {
    value: "weekly",
    label: "Weekly",
    description: "Publish one chapter per week automatically",
  },
  {
    value: "custom",
    label: "Custom",
    description: "Set specific dates for each chapter publication",
  },
];

interface ScheduleFormProps {
  chapters: ChapterDetail[];
  form: {
    interval?: "daily" | "weekly" | "custom";
    chapter_ids?: number[];
    custom_schadules?: CustomSchaduleChapterRequest[];
    enabled_schadules_published: boolean;
  };
  updateField: <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => void;
  isSubmitting: boolean;
  isReviewed: boolean;
}

function ScheduleForm({
  chapters,
  form,
  updateField,
  isSubmitting,
  isReviewed,
}: ScheduleFormProps) {
  const [selectedChapters, setSelectedChapters] = useState<
    CustomSchaduleChapterRequest[]
  >(form.custom_schadules || []);

  const handleChapterSelect = (selectedIds: string[]) => {
    const chapterIds = selectedIds.map(Number);

    if (form.interval === "custom") {
      const newSelectedChapters = chapterIds.map((id) => {
        const existing = selectedChapters.find((sc) => sc.chapter_id === id);
        if (existing) return existing;

        const chapter = chapters.find((c) => c.chapter_id === id);
        return {
          chapter_id: id,
          custom_date: undefined,
        };
      });

      setSelectedChapters(newSelectedChapters);
      updateField("custom_schadules", newSelectedChapters);
    }

    updateField("chapter_ids", chapterIds.length > 0 ? chapterIds : undefined);
  };

  const handleDateChange = (chapterId: number, date: Date) => {
    const updatedChapters = selectedChapters.map((sc) =>
      sc.chapter_id === chapterId ? { ...sc, custom_date: date } : sc
    );

    setSelectedChapters(updatedChapters);
    updateField("custom_schadules", updatedChapters);
  };

  const handleTabChange = (value: "daily" | "weekly" | "custom") => {
    updateField("interval", value);
    if (value !== "custom") {
      setSelectedChapters([]);
    }
  };

  return (
    <Card className="rounded-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex flex-row items-start gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
              <CalendarClock className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">
                Publishing Schedule (Optional)
              </CardTitle>
              <CardDescription className="text-xs">
                Schedule automatic chapter publishing
              </CardDescription>
            </div>
          </div>
          <Switch
            defaultChecked={form.enabled_schadules_published}
            onChange={(checked) =>
              updateField("enabled_schadules_published", checked)
            }
            disabled={isSubmitting || isReviewed}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {form.enabled_schadules_published && (
          <>
            <div>
              <Label className="text-sm font-medium">Publishing Interval</Label>
              <Tabs
                value={form.interval}
                // @ts-ignore
                onValueChange={handleTabChange}
                className="mt-2"
              >
                <TabsList className="grid w-full grid-cols-3">
                  {scheduleTabs.map((tab) => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      disabled={
                        isSubmitting ||
                        isReviewed ||
                        !form.enabled_schadules_published
                      }
                      className="w-full"
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            <div>
              <Label className="text-sm font-medium">
                Chapters to Publish{" "}
                {form.interval === "custom" ? "" : "(Optional)"}
              </Label>
              <p className="text-xs text-muted-foreground mb-2">
                {form.interval === "custom"
                  ? "Select chapters and set their publication dates"
                  : "Select specific draft chapters to include in the schedule"}
              </p>
              <MultiSelect<ChapterDetail>
                data={chapters.filter((ch) => !ch.is_published)}
                getLabel={(ch) => `${ch.chapter_title}`}
                getValue={(ch) => String(ch.chapter_id)}
                onValueChange={handleChapterSelect}
                defaultValue={form?.chapter_ids?.map(String)}
                placeholder="Select chapters..."
                maxCount={5}
                disabled={
                  isSubmitting ||
                  isReviewed ||
                  !form.enabled_schadules_published
                }
                className="w-full"
              />
            </div>

            {form.interval === "custom" && selectedChapters.length > 0 && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Schedule Dates</Label>
                <div className="space-y-2">
                  {selectedChapters.map((schedule) => {
                    const chapter = chapters.find(
                      (c) => c.chapter_id === schedule.chapter_id
                    );
                    return (
                      <div
                        key={schedule.chapter_id}
                        className="flex items-center justify-between rounded-md border p-3"
                      >
                        <div className="truncate">
                          <p className="text-sm font-medium">
                            {chapter?.chapter_title ||
                              `Chapter ${schedule.chapter_id}`}
                          </p>
                        </div>
                        {schedule.chapter_id && (
                          <DatePickerWithPresets
                            onDateChange={(date) =>
                              handleDateChange(schedule.chapter_id!, date)
                            }
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

const JustLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Review Submission
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Evaluate this novel submission and provide feedback
          </p>
        </div>
      </div>
      {children}
    </motion.div>
  );
};
//  <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-700/30">
//    <div className="flex items-center justify-between ">
//      <div className="flex flex-row items-start gap-2">
//        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
//          <CalendarClock className="h-4 w-4" />
//        </div>
//        <div>
//          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
//            Publishing Schedule (Optional)
//          </h3>
//          <p className="text-xs text-gray-500 dark:text-gray-400">
//            Schedule automatic chapter publishing
//          </p>
//        </div>
//      </div>
//      <div className="z-99">
//        <Switch
//          defaultChecked={form.enabled_schadules_published}
//          onChange={() =>
//            updateField(
//              "enabled_schadules_published",
//              !form.enabled_schadules_published
//            )
//          }
//          disabled={isSubmitting || isReviewed}
//        />
//        {/* <Badge variant={"destructive"}>Coming Soon</Badge> */}
//      </div>
//    </div>

//    <div className="mt-4 space-y-4">
//      <div>
//        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
//          Publishing Interval
//        </Label>
//        <div className="mt-2 flex gap-3">
//          <Btn
//            disabled={
//              isSubmitting || isReviewed || !form.enabled_schadules_published
//            }
//            variant={form.interval === "daily" ? "default" : "outline"}
//            onClick={() => {
//              updateField("interval", "daily");
//            }}
//            className="flex-1"
//          >
//            Daily
//          </Btn>
//          <Btn
//            variant={form?.interval === "weekly" ? "default" : "outline"}
//            onClick={() => {
//              updateField("interval", "weekly");
//            }}
//            className="flex-1"
//            disabled={
//              isSubmitting || isReviewed || !form.enabled_schadules_published
//            }
//          >
//            Weekly
//          </Btn>
//        </div>
//      </div>

//      <div>
//        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
//          Chapters to Publish (Optional)
//        </Label>
//        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//          Select specific All of Draft chapters to include in the schedule
//        </p>
//        <MultiSelect<ChapterDetail>
//          data={chapters.filter((ch) => !ch.is_published)}
//          getLabel={(ch) => `${ch.chapter_title}`}
//          getValue={(ch) => String(ch.chapter_id)}
//          onValueChange={(values) => {
//            const chapterIds = values.map(Number);
//            updateField(
//              "chapter_ids",
//              chapterIds.length > 0 ? chapterIds : undefined
//            );
//          }}
//          defaultValue={form?.chapter_ids?.map(String)}
//          placeholder="Select chapters..."
//          maxCount={5} // optional: summarize if more than 5
//          disabled={
//            isSubmitting || isReviewed || !form.enabled_schadules_published
//          }
//          className="w-full"
//        />
//      </div>
//    </div>
//  </div>;
