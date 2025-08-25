"use client";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { memo, useCallback, useMemo, useState } from "react";
import {
  BookIcon,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronsUpDown,
  ChevronUp,
  Clock,
  FileEdit,
  History,
  Info,
  MinusCircle,
  Plus,
  PlusCircle,
  RemoveFormatting,
  Trash2,
  XCircle,
} from "lucide-react";
import {
  ChapterDraftResponse,
  DraftHistoryResponse,
  mapChapterToWorkspace,
  NovelChangeField,
  SummaryNovelChanges,
} from "@/src/lib/dtos/novel-dto";

interface ChangeItemProps {
  field: string;
  oldValue: any;
  newValue: any;
  icon?: React.ReactNode;
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Combobox, ComboboxOption } from "@/components/ui/combobox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Alert from "../../ui/alert/Alert";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import PreviewWorkspaceWrapper from "../../workspace/PreviewWorkspaceWrapper";
import React from "react";
import { RelativeTimeCard } from "@/components/ui/relative-time-card";
import { Typography } from "@/components/ui/typography";

type Props = {
  summaryChanges: DraftHistoryResponse;
};

export function SummarySubmissionChanges({ summaryChanges }: Props) {
  const [open, setOpen] = React.useState(false);
  const [selectedChapterId, setSelectedChapterId] = React.useState<string>("");
  const [openCollapsibles, setOpenCollapsibles] = React.useState<
    Record<string, boolean>
  >({});

  // Determine alert variant based on submission status
  const alertVariant = useMemo(() => {
    return summaryChanges.submission.submission_status === "approved"
      ? "success"
      : summaryChanges.submission.submission_status === "rejected"
        ? "destructive"
        : "secondary";
  }, [summaryChanges.submission.submission_status]);

  const alertTitle = useMemo(() => {
    return summaryChanges.submission.submission_status === "approved"
      ? "Submission Approved"
      : summaryChanges.submission.submission_status === "rejected"
        ? "Submission Rejected"
        : "Submission In Review";
  }, [summaryChanges.submission.submission_status]);

  const alertDescription = useMemo(() => {
    return summaryChanges.submission.submission_status === "approved"
      ? "The latest submission of this novel has been approved."
      : summaryChanges.submission.submission_status === "rejected"
        ? "The submission of this novel has been rejected. Please review the feedback."
        : "The submission of this novel is currently under review.";
  }, [summaryChanges]);
  const alertTheme = useMemo(() => {
    return summaryChanges.submission.submission_status === "approved"
      ? "success"
      : summaryChanges.submission.submission_status === "rejected"
        ? "error"
        : "info";
  }, [summaryChanges.submission.submission_status]);
  // Prepare combobox options from chapter drafts
  const comboboxOptions: ComboboxOption[] = useMemo(() => {
    return [
      ...summaryChanges.summary_changes.chapter_changes.drafts.map(
        (chapter) => ({
          label: chapter.title || `Chapter Draft ${chapter.draft_id}`,
          value:
            chapter.source_chapter_id?.toString() ??
            chapter.draft_id.toString(),
        })
      ),
    ];
  }, [summaryChanges.summary_changes.chapter_changes.drafts]);

  const selectedChapter = useMemo(() => {
    const payload =
      summaryChanges.summary_changes.chapter_changes.drafts.find(
        (chapter) =>
          (chapter.source_chapter_id?.toString() ??
            chapter.draft_id.toString()) === selectedChapterId
      ) ??
      summaryChanges.summary_changes.chapter_changes.drafts.find(
        (chapter) => chapter.draft_id.toString() === selectedChapterId
      );

    return payload;
  }, [
    selectedChapterId,
    summaryChanges.summary_changes.chapter_changes.drafts,
  ]);

  // Toggle collapsible
  const toggleCollapsible = useCallback((key: string) => {
    setOpenCollapsibles((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  // Render field change
  const renderFieldChange = useCallback(
    (field: string, oldValue: any, newValue: any) => {
      return (
        <div className="grid grid-cols-2 gap-2 py-1">
          <div className="space-y-1">
            <p className="text-md font-medium">Old {field}</p>
            <Typography.Paragraph className="break-words flex flex-col gap-2 rounded-lg text-sm whitespace-pre-wrap leading-7 [&:not(:first-child)]:mt-6">
              {oldValue ?? <span className="text-gray-400">Empty</span>}
            </Typography.Paragraph>
          </div>
          <div className="space-y-1">
            <p className="text-md font-medium">New {field}</p>
            <Typography.Paragraph className="break-words flex flex-col gap-2 rounded-lg text-sm whitespace-pre-wrap leading-7 [&:not(:first-child)]:mt-6">
              {newValue ?? <span className="text-gray-400">Empty</span>}
            </Typography.Paragraph>
          </div>
        </div>
      );
    },
    []
  );

  // Render genre changes
  const renderGenreChanges = useCallback(() => {
    const genreChanges = summaryChanges.summary_changes.novel_changes.genres;
    if (!genreChanges) return null;

    return (
      <Collapsible
        open={openCollapsibles["genres"]}
        onOpenChange={() => toggleCollapsible("genres")}
        className="space-y-2"
      >
        <CollapsibleTrigger className="w-full">
          <div className="flex items-center justify-between rounded-md bg-secondary p-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="font-medium">Genre Changes</span>
            </div>
            <div className="flex items-center gap-2">
              {genreChanges.added?.length && (
                <Badge variant="success" className="gap-1">
                  <PlusCircle className="h-3 w-3" />
                  {genreChanges.added.length} Added
                </Badge>
              )}
              {genreChanges.removed?.length && (
                <Badge variant="destructive" className="gap-1">
                  <MinusCircle className="h-3 w-3" />
                  {genreChanges.removed.length} Removed
                </Badge>
              )}
              <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pl-2">
          {genreChanges.added && genreChanges.added?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Added Genres
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {genreChanges.added.map((genre) => (
                  <Badge key={genre.id} variant="success">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          {genreChanges.removed && genreChanges.removed?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Removed Genres
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {genreChanges.removed.map((genre) => (
                  <Badge key={genre.id} variant="destructive">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CollapsibleContent>
      </Collapsible>
    );
  }, []);

  // Render main genre change
  const renderMainGenreChange = useCallback(() => {
    const mainGenreChange =
      summaryChanges.summary_changes.novel_changes.source_main_genre;
    if (!mainGenreChange) return null;

    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4" />
          <span className="font-medium">Main Genre Change</span>
        </div>
        <div className="grid grid-cols-2 gap-2 py-1 pl-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              Old Main Genre
            </p>
            <Badge>{mainGenreChange.old.name}</Badge>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              New Main Genre
            </p>
            <Badge variant="success">{mainGenreChange.new.name}</Badge>
          </div>
        </div>
      </div>
    );
  }, [summaryChanges.summary_changes.novel_changes.source_main_genre]);

  // Render chapter action badge
  const renderChapterActionBadge = (
    actionType: "create" | "update" | "delete"
  ) => {
    switch (actionType) {
      case "create":
        return (
          <Badge variant="success" className="gap-1">
            <PlusCircle className="h-3 w-3" />
            New Chapter
          </Badge>
        );
      case "update":
        return (
          <Badge variant="secondary" className="gap-1">
            <FileEdit className="h-3 w-3" />
            Updated
          </Badge>
        );
      case "delete":
        return (
          <Badge variant="destructive" className="gap-1">
            <Trash2 className="h-3 w-3" />
            Deleted
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <React.Fragment>
      <Alert
        variant={alertTheme}
        title={alertTitle}
        message={alertDescription}
        linkText="View Changes"
        onClick={() => setOpen(true)}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 sm:max-w-[1000px]">
          <section className="flex flex-col md:flex-row max-h-[90vh] overflow-hidden">
            <DialogTitle className="sr-only">Submission Changes</DialogTitle>
            <DialogDescription className="sr-only">
              View detailed changes in this submission
            </DialogDescription>

            {/* Left Panel - Novel Changes */}
            <section className="flex-1 overflow-y-auto border-b md:border-b-0 md:border-r p-4 md:p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-secondary">
                    <History className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Novel Changes</h3>
                    <p className="text-sm text-muted-foreground">
                      Summary of changes made to the novel
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Submission Info */}
                <Card className="shadow-none">
                  <CardHeader className="p-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">
                        Submission Info
                      </CardTitle>
                      <Badge variant={alertVariant}>
                        {summaryChanges.submission.submission_status ===
                          "approved" && (
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                        )}
                        {summaryChanges.submission.submission_status ===
                          "rejected" && <XCircle className="h-3 w-3 mr-1" />}
                        {summaryChanges.submission.submission_status ===
                          "in_review" && <Clock className="h-3 w-3 mr-1" />}
                        {summaryChanges.submission.submission_status.replace(
                          "_",
                          " "
                        )}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Submitted At
                        </p>
                        <RelativeTimeCard
                          date={summaryChanges.submission.submitted_at}
                        />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Notes</p>
                        <p className="text-sm">
                          {summaryChanges.submission.submission_notes ||
                            "No notes provided"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Novel Field Changes */}
                {Object.entries(
                  summaryChanges.summary_changes.novel_changes
                ).map(([field, change]) => {
                  if (field === "genres" || field === "source_main_genre")
                    return null;

                  const typedField = field as NovelChangeField;
                  const typedChange = change as { old: any; new: any };

                  return (
                    <Collapsible
                      key={field}
                      open={openCollapsibles[field]}
                      onOpenChange={() => toggleCollapsible(field)}
                    >
                      <CollapsibleTrigger className="w-full">
                        <div className="flex items-center justify-between rounded-md bg-secondary p-3">
                          <div className="flex items-center gap-2">
                            <FileEdit className="h-4 w-4" />
                            <span className="font-medium capitalize">
                              {field.replace("_", " ")}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">Changed</Badge>
                            <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="bg-background p-3 rounded-b-md border border-t-0">
                        {renderFieldChange(
                          field.replace("_", " "),
                          typedChange.old,
                          typedChange.new
                        )}
                      </CollapsibleContent>
                    </Collapsible>
                  );
                })}

                {/* Genre Changes */}
                {renderMainGenreChange()}
                {renderGenreChanges()}

                {/* Chapter Summary */}
                <Card>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm font-medium">
                      Chapter Changes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-success">
                        {
                          summaryChanges.summary_changes.chapter_changes.counts
                            .create
                        }
                      </p>
                      <p className="text-xs text-muted-foreground">New</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-info">
                        {
                          summaryChanges.summary_changes.chapter_changes.counts
                            .update
                        }
                      </p>
                      <p className="text-xs text-muted-foreground">Updated</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-destructive">
                        {
                          summaryChanges.summary_changes.chapter_changes.counts
                            .delete
                        }
                      </p>
                      <p className="text-xs text-muted-foreground">Deleted</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Right Panel - Chapter Changes */}
            <section className="flex-1 flex flex-col max-h-[90vh]">
              <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-4 border-b">
                <h3 className="font-semibold">Chapter Preview</h3>
                <div className="w-full sm:w-64">
                  <Combobox
                    options={comboboxOptions}
                    selectedValue={selectedChapterId}
                    onChange={(value) => {
                      // console.log(
                      //   "🚀 ~ SummarySubmissionChanges ~ value:",
                      //   value
                      // );
                      setSelectedChapterId(value);
                    }}
                    placeholder="Select a chapter"
                    searchPlaceholder="Search chapters..."
                    fallbackEmptyText="No chapters found"
                  />
                </div>
              </header>
              {selectedChapter ? (
                <div className="flex-1 overflow-auto p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <div>
                      <h4 className="font-medium">
                        {selectedChapter.title || "Untitled Chapter"}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        {renderChapterActionBadge(selectedChapter.action_type)}
                        <Badge variant="outline">
                          {selectedChapter.word_count?.toLocaleString() || "0"}{" "}
                          words
                        </Badge>
                        <Badge variant="outline">
                          {selectedChapter.paragraph_count?.toLocaleString() ||
                            "0"}{" "}
                          paragraphs
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <RelativeTimeCard date={selectedChapter.created_at} />
                    </div>
                  </div>

                  <TabsPreview
                    selectedChapter={selectedChapter}
                    summaryChanges={summaryChanges}
                  />
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-4">
                  <BookOpen className="h-8 w-8 mb-2" />
                  <p>Select a chapter to preview changes</p>
                </div>
              )}
            </section>
          </section>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
const TabsPreview = memo(
  ({
    selectedChapter,
    summaryChanges,
  }: {
    summaryChanges: DraftHistoryResponse;
    selectedChapter: ChapterDraftResponse | undefined;
  }) => {
    // console.log("🚀 ~ selectedChapter:", selectedChapter);
    return (
      <Tabs defaultValue="changes_chapters" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="prev_chapters">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="flex items-center gap-1">
                  <Info className="h-3 w-3" /> Original
                </span>
              </TooltipTrigger>
              <TooltipContent>Original version of the chapter</TooltipContent>
            </Tooltip>
          </TabsTrigger>
          <TabsTrigger value="changes_chapters">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="flex items-center gap-1">
                  <FileEdit className="h-3 w-3" /> Changes
                </span>
              </TooltipTrigger>
              <TooltipContent>Modified version of the chapter</TooltipContent>
            </Tooltip>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prev_chapters" className="mt-4">
          {selectedChapter?.original_data ? (
            <div className="prose dark:prose-invert max-w-none">
              <PreviewWorkspaceWrapper
                chapters={[
                  mapChapterToWorkspace(
                    selectedChapter.original_data,
                    summaryChanges?.submission?.source_novel_id
                  ),
                ]}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <FileEdit className="h-8 w-8 mb-2" />
              <p>No original version available</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="changes_chapters" className="mt-4">
          {selectedChapter?.content ? (
            <div className="prose dark:prose-invert max-w-none">
              <PreviewWorkspaceWrapper
                chapters={[
                  mapChapterToWorkspace(
                    {
                      chapter_id: selectedChapter?.draft_id ?? Math.random(),
                      content: selectedChapter?.content ?? "",
                      created_at:
                        selectedChapter?.created_at ?? new Date().toISOString(),
                      is_published: false,
                      paragraph_count: selectedChapter?.paragraph_count || 0,
                      title: selectedChapter?.title || "",
                      updated_at:
                        selectedChapter?.updated_at ?? new Date().toISOString(),
                      word_count: selectedChapter?.word_count || 0,
                      source_novel_id: selectedChapter?.source_novel_id,
                    },
                    summaryChanges.submission.source_novel_id
                  ),
                ]}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <FileEdit className="h-8 w-8 mb-2" />
              <p>No original version available</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    );
  }
);
