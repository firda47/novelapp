"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ChevronDown,
  CheckCircle2,
  Send,
  Info,
  Ban,
} from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { memo, useEffect, useMemo, useState, useTransition } from "react";
import TextArea from "../../form/input/TextArea";
import { toast } from "sonner";
import { unpublishNovelAction } from "@/src/lib/action/novel-action";
import { SessionProps } from "@/src/types";
import { TransitionIcon } from "../../atoms/TransitionIcon";
import {
  ChapterDetail,
  PublishedRequestType,
  PublishScheduleSummary,
} from "@/src/lib/dtos/novel-dto";
import Checkbox from "../../form/input/Checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PublishedRequest } from "@/src/lib/validations/novel-validation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import ContainerIcons from "../../atoms/ContainerIcon";
import Alert from "../../ui/alert/Alert";

type AdminActionType = "republish" | "unpublish";
type ActionTargetType = "novel" | "chapters";

type AdminActionFormProps = SessionProps & {
  novelTitle: string;
  novelID: number;
  actionType: AdminActionType;
  onAction?: (payload: {
    novel_id: number;
    action: AdminActionType;
    type: ActionTargetType;
    reason: string;
    unpublish_chapters?: number[];
  }) => void;
  className?: string;
  activeSchadulePub: PublishScheduleSummary | undefined;

  chapters?: ChapterDetail[]; // Tambahkan prop chapters opsional
};

export const AdminActionForm = memo(
  ({
    novelTitle,
    novelID,
    session,
    actionType,
    onAction,
    className,
    activeSchadulePub,
    chapters = [],
  }: AdminActionFormProps) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isSubmitting, startTransition] = useTransition();
    const [localChapters, setLocalChapters] =
      useState<ChapterDetail[]>(chapters);
    const form = useForm<z.infer<typeof PublishedRequest>>({
      resolver: zodResolver(PublishedRequest),
      defaultValues: {
        reason: "",
        type: "novel",
        action: "unpublish", // Default action
        chapters: [],
      },
    });

    const watchType = form.watch("type");
    const watchAction = form.watch("action");

    const handleChapterToggle = (chapterId: number, checked: boolean) => {
      const currentChapters = form.getValues("chapters") || [];
      const newChapters = checked
        ? [...currentChapters, chapterId]
        : currentChapters.filter((id) => id !== chapterId);
      form.setValue("chapters", newChapters);
    };

    async function onSubmit(values: z.infer<typeof PublishedRequest>) {
      startTransition(async () => {
        try {
          const payload: PublishedRequestType = {
            novel_id: novelID,
            action: values.action,
            type: values.type,
            reason: values.reason,
            ...(values.type === "chapters" && {
              unpublish_chapters: values.chapters,
            }),
          };
          // console.log("🚀 ~ startTransition ~ payload:", payload);

          const resp = await unpublishNovelAction(payload, session);

          startTransition(() => {
            if (resp.status === "success") {
              toast.success(
                values.action === "republish"
                  ? "Successfully Published"
                  : "Successfully Unpublished",
                {
                  description: `${novelTitle} has been ${values.action === "republish" ? "republished" : "unpublished"}.`,
                }
              );

              if (values.type === "chapters" && values.chapters) {
                setLocalChapters((prev) =>
                  prev.map((chapter) => {
                    if (values.chapters!.includes(chapter.chapter_id)) {
                      return {
                        ...chapter,
                        is_published:
                          values.action === "republish" ? true : false,
                      };
                    }
                    return chapter;
                  })
                );
                form.setValue("chapters", []);
              }

              onAction?.(payload);
            } else {
              toast.error("Error", {
                description: resp.message || "Failed to process request",
              });
            }
          });
        } catch (error) {
          toast.error("Error", {
            description: "Failed to process request. Please try again.",
          });
        }
      });
    }
    const handleSelectAll = () => {
      const selected =
        watchAction === "unpublish"
          ? localChapters.filter((ch) => ch.is_published)
          : localChapters.filter((ch) => !ch.is_published);
      form.setValue(
        "chapters",
        selected.map((ch) => ch.chapter_id)
      );
    };

    const handleUnselectAll = () => {
      form.setValue("chapters", []);
    };

    useEffect(() => {
      if (watchType === "chapters" && localChapters.length > 0) {
        if (watchAction === "unpublish") {
          const publishedChapters = localChapters
            .filter((ch) => ch.is_published)
            .map((ch) => ch.chapter_id);
          form.setValue("chapters", publishedChapters);
        } else {
          const unpublishedChapters = localChapters
            .filter((ch) => !ch.is_published)
            .map((ch) => ch.chapter_id);
          form.setValue("chapters", unpublishedChapters);
        }
      }
    }, [watchType, watchAction, localChapters]);

    useEffect(() => {
      if (watchType === "novel") {
        form.setValue("action", actionType);
      }
    }, [watchType, actionType]);

    const styles = useMemo(() => {
      return {
        unpublish: {
          borderColor: "border-destructive/30 dark:border-destructive/50",
          iconBg: "bg-destructive/10 dark:bg-destructive/20",
          iconColor: "text-destructive dark:text-destructive-foreground",
          buttonVariant: "destructive" as const,
          focusRing: "focus:ring-destructive/50 dark:focus:ring-destructive/80",
          dotColor: "bg-destructive",
          title: "Publication Management",
          description: `Manage publication status for "${novelTitle}"`,
          placeholder: "Explain your action...",
          buttonText: "Confirm Action",
          icon: <AlertCircle className="h-5 w-5" />,
        },
        republish: {
          borderColor: "border-green-300 dark:border-green-700/50",
          iconBg: "bg-green-100 dark:bg-green-900/30",
          iconColor: "text-green-600 dark:text-green-400",
          buttonVariant: "default" as const,
          focusRing: "focus:ring-green-500 dark:focus:ring-green-800",
          dotColor: "bg-green-500",
          title: "Publication Management",
          description: `Manage publication status for "${novelTitle}"`,
          placeholder: "Explain your action...",
          buttonText: "Confirm Action",
          icon: <CheckCircle2 className="h-5 w-5" />,
        },
      };
    }, []);

    const currentStyle = styles[watchAction];

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "relative rounded-xl border bg-white p-6 shadow-sm dark:bg-gray-800 space-y-4",
          currentStyle.borderColor,
          className
        )}
      >
        <div className="flex items-start gap-4">
          <ContainerIcons
            className="w-10 h-10"
            variant={watchAction === "republish" ? "green" : "pink"}
          >
            {currentStyle.icon}
          </ContainerIcons>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {currentStyle.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {currentStyle.description}
            </p>
          </div>
        </div>
        {activeSchadulePub && (
          <Alert
            variant="warning"
            title="Caution: Ongoing Scheduled Publication"
            showLink={false}
            message={`This novel is currently under an active ${activeSchadulePub.interval_type} publication schedule, set to end on ${new Date(activeSchadulePub.end_date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}. A total of ${activeSchadulePub.total_chapters} chapters are planned, with ${activeSchadulePub.remaining_chapters} chapter(s) remaining to be published.`}
          ></Alert>
        )}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-6 space-y-6"
          >
            {/* Action Selection Radio Group */}
            <FormField
              control={form.control}
              name="action"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Action Type</FormLabel>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem
                        value="unpublish"
                        id="unpublish"
                        className="peer sr-only"
                        disabled={watchType === "novel"}
                      />
                      <Label
                        htmlFor="unpublish"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-destructive [&:has([data-state=checked])]:border-destructive"
                      >
                        <Ban className="mb-2 h-6 w-6 text-destructive" />
                        Unpublish
                        <span className="mt-1 text-xs text-muted-foreground">
                          Make content unavailable
                        </span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem
                        value="republish"
                        id="republish"
                        className="peer sr-only"
                        disabled={watchType === "novel"}
                      />
                      <Label
                        htmlFor="republish"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-green-500 [&:has([data-state=checked])]:border-green-500"
                      >
                        <CheckCircle2 className="mb-2 h-6 w-6 text-green-500" />
                        Republish
                        <span className="mt-1 text-xs text-muted-foreground">
                          Make content available
                        </span>
                      </Label>
                    </div>
                  </RadioGroup>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Target Selection Tabs */}
            {chapters.length > 0 && (
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target</FormLabel>
                    <Tabs
                      value={field.value}
                      onValueChange={field.onChange}
                      className="w-full"
                    >
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="novel">
                          <div className="flex items-center gap-2">
                            <span>Entire Novel</span>
                            <HoverCard>
                              <HoverCardTrigger asChild>
                                <Info className="h-4 w-4 opacity-70" />
                              </HoverCardTrigger>
                              <HoverCardContent className="w-80">
                                <p className="text-sm">
                                  {watchAction === "unpublish"
                                    ? "Unpublish the entire novel, making all chapters unavailable."
                                    : "Republish the entire novel, making all chapters available."}
                                </p>
                              </HoverCardContent>
                            </HoverCard>
                          </div>
                        </TabsTrigger>
                        <TabsTrigger value="chapters">
                          <div className="flex items-center gap-2">
                            <span>Specific Chapters</span>
                            <HoverCard>
                              <HoverCardTrigger asChild>
                                <Info className="h-4 w-4 opacity-70" />
                              </HoverCardTrigger>
                              <HoverCardContent className="w-80">
                                <p className="text-sm">
                                  {watchAction === "unpublish"
                                    ? "Select individual chapters to unpublish while keeping others available."
                                    : "Select individual chapters to republish while keeping others unchanged."}
                                </p>
                              </HoverCardContent>
                            </HoverCard>
                          </div>
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Chapter Selection */}
            {watchType === "chapters" && chapters.length > 0 && (
              <FormField
                control={form.control}
                name="chapters"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex justify-between items-center">
                      <FormLabel>
                        {watchAction === "unpublish"
                          ? "Chapters to Unpublish"
                          : "Chapters to Republish"}
                      </FormLabel>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <Label className="flex items-center gap-1 cursor-pointer">
                          <Checkbox
                            onChange={(e) =>
                              e ? handleSelectAll() : handleUnselectAll()
                            }
                            checked={(watchAction === "unpublish"
                              ? localChapters.filter((ch) => ch.is_published)
                              : localChapters.filter((ch) => !ch.is_published)
                            ).every((ch) =>
                              field.value?.includes(ch.chapter_id)
                            )}
                          />
                          Select All
                        </Label>
                        <span>• {field.value?.length || 0} selected</span>
                      </div>
                    </div>

                    <div className="grid gap-2 max-h-64 overflow-y-auto p-2 border rounded-lg">
                      {localChapters
                        .sort((a, b) => a.chapter_id - b.chapter_id)
                        .map((chapter, index) => {
                          const isSelected = field.value?.includes(
                            chapter.chapter_id
                          );
                          const isPublished = chapter.is_published;
                          const isDisabled =
                            (watchAction === "unpublish" && !isPublished) ||
                            (watchAction === "republish" && isPublished);

                          return (
                            <div
                              key={chapter.chapter_id}
                              className={cn(
                                "flex flex-row items-center justify-between rounded-lg border p-4 transition-colors",
                                isSelected
                                  ? watchAction === "unpublish"
                                    ? "bg-destructive/10 border-destructive/20"
                                    : "bg-green-100/50 border-green-300/50 dark:bg-green-900/20"
                                  : "hover:bg-accent/50",
                                isDisabled && "opacity-50 cursor-not-allowed"
                              )}
                            >
                              <div className="space-y-0.5">
                                <Label className="text-base">
                                  Chapter {index + 1}: {chapter.chapter_title}
                                </Label>
                                <Badge
                                  className={cn(
                                    "text-xs text-muted-foreground",
                                    isSelected
                                      ? watchAction === "unpublish"
                                        ? "bg-destructive/10 border-destructive/20"
                                        : "bg-green-100/50 border-green-300/50 dark:bg-green-900/20"
                                      : "hover:bg-accent/50",
                                    isDisabled &&
                                      "opacity-50 cursor-not-allowed"
                                  )}
                                >
                                  {isSelected
                                    ? watchAction === "republish"
                                      ? "Published"
                                      : "Unpublished"
                                    : watchAction !== "republish"
                                      ? "Published"
                                      : "Unpublished"}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4">
                                <Switch
                                  className="border border-red-500"
                                  id={`chapter-${chapter.chapter_id}`}
                                  checked={isSelected}
                                  onCheckedChange={(checked) => {
                                    if (!isDisabled) {
                                      handleChapterToggle(
                                        chapter.chapter_id,
                                        checked
                                      );
                                    }
                                  }}
                                  disabled={isDisabled}
                                  color={
                                    watchAction === "unpublish" ? "red" : "blue"
                                  }
                                />
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Reason Field */}
            <div className="space-y-3">
              <motion.button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.01 }}
                className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                <div className="flex items-center gap-2">
                  <span>Reason / Notes</span>
                  {form.watch("reason") && (
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        currentStyle.dotColor
                      )}
                    />
                  )}
                </div>
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4" />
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
                    <FormField
                      control={form.control}
                      name="reason"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <TextArea
                              {...field}
                              rows={4}
                              disabled={isSubmitting}
                              placeholder={
                                watchAction === "republish"
                                  ? "Add any additional notes about this publication..."
                                  : "Explain why you're unpublishing..."
                              }
                              className={cn(
                                "w-full rounded-lg border-gray-300 bg-white px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400",
                                watchAction === "republish"
                                  ? "focus:border-green-500 focus:ring-green-500 dark:focus:border-green-500 dark:focus:ring-green-500"
                                  : "focus:border-destructive focus:ring-destructive dark:focus:border-destructive dark:focus:ring-destructive"
                              )}
                            />
                          </FormControl>
                          <FormDescription className="text-xs">
                            {watchAction === "republish"
                              ? "This note will be visible to the author."
                              : "This reason will be visible to readers."}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Button */}
            <motion.div
              whileHover={!isSubmitting ? { scale: 1.01 } : {}}
              whileTap={!isSubmitting ? { scale: 0.99 } : {}}
            >
              <Button
                type="submit"
                variant={currentStyle.buttonVariant}
                className={cn(
                  "w-full rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-4",
                  currentStyle.focusRing,
                  isSubmitting && "opacity-50 cursor-not-allowed"
                )}
                disabled={isSubmitting}
              >
                <TransitionIcon isPending={isSubmitting}>
                  <Send className="size-4" />
                </TransitionIcon>
                {isSubmitting
                  ? "Processing..."
                  : watchAction === "republish"
                    ? "Confirm Republish"
                    : "Confirm Unpublish"}
              </Button>
            </motion.div>
          </form>
        </Form>
      </motion.div>
    );
  }
);
