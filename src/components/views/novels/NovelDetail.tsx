"use client";

import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";

import {
  GenreResponse,
  MainGenres,
  NovelDetailResponse,
  ReviewSubmissionResponse,
  UnpublishHistoryResponse,
  UpdateNovelRequest,
} from "@/src/lib/dtos/novel-dto";
import { toast } from "sonner";
import ErrorComponent from "../../atoms/ErrorComponent";
import Badge, { BadgeColor } from "../../ui/badge/Badge";
import { capitalizeFirst } from "@/src/utils/text";
import Label from "../../form/Label";
import Span from "../../atoms/Span";
import Input from "../../form/input/InputField";
import TextArea from "../../form/input/TextArea";
import { NovelSubmissionProgress } from "../submission/NovelSubmissionProgress";
import NovelCoverImage from "./CoverImage";
import { ReviewStatus, SubmissionStatus } from "@/src/types/novel";
import { Session } from "next-auth";
import Constant from "@/src/constants";
import { motion } from "framer-motion";
import { useSetSubmissionHistory } from "@/src/context/SubmissionContext";
import AdminReviewForm from "./AdminReviewForm";
import { UserSubmissionForm } from "./UserSubmitForm";
import { convertToISOString } from "@/src/utils/timeAgo";
import { BannerAboutNovel } from "./BannerAboutNovel";
import { MultiSelect } from "@/components/ui/multi-select";
import { updateNovelAction } from "@/src/lib/action/novel-action";
import { LoadingToast } from "../../ui/loading/LoadingToast";
import { useDebounce } from "@/src/hooks/useDebounce";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdminActionForm } from "./AdminUnpublishedForm";
import { Typography } from "@/components/ui/typography";
export interface NovelDetailWithForm extends NovelDetailResponse {
  description: string;
  genres: GenreResponse[];
  submissionNotes: string;
  cover: string;
  submission_status: SubmissionStatus;
  pen_name: string;
  set_genres: string[];
  rate_age?: number;
}

// Custom hook for form state management
const useNovelForm = (initialState: NovelDetailWithForm) => {
  const [form, setForm] = useState<NovelDetailWithForm>(initialState);

  const updateField = useCallback(
    <K extends keyof NovelDetailWithForm>(
      field: K,
      value: NovelDetailWithForm[K]
    ) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  return { form, updateField };
};

// Form validation

interface NovelDetailPageProps {
  payload: NovelDetailResponse;
  session: Session;
  resolvedGenres: GenreResponse[];
  isSupabaseAction: boolean;
  resolvedUnpublishedHistory: UnpublishHistoryResponse[];
  resolvedMainGenres: MainGenres[];
}

export default function NovelDetailPage({
  payload,
  session,
  resolvedGenres,
  resolvedMainGenres,
  isSupabaseAction,
  resolvedUnpublishedHistory,
}: NovelDetailPageProps) {
  const router = useRouter();
  const { debounce } = useDebounce();
  const setSubmissionCtx = useSetSubmissionHistory();
  const { novel_id, genres, is_collaborative, submission_status, chapters } =
    payload;
  const [isLoading, startTransition] = useTransition();
  // Initialize form state
  const { form, updateField } = useNovelForm({
    ...payload,
    description: payload.description ?? "",
    genres: genres ?? [],
    submissionNotes: "",
    cover: payload.cover ?? "",
    submission_status: payload.submission_status,
    pen_name: payload.pen_name ?? "",
    set_genres: genres.map((g) => g.genre_id.toString()),
    rate_age: payload.rate_age,
    title: payload.title,
    status: payload.status,
    source_main_genre_id: payload.source_main_genre_id,
    // should_reattempt: payload.should_reattempt ?? false,
    should_reattempt: payload.should_reattempt,
    total_chapters: payload.chapters?.length ?? payload.total_chapters,
    chapters: payload.chapters ?? [],
  });
  // console.log(chapters);
  const isUserOrCreator =
    session?.user?.role === "user" || session?.user?.role === "creator";
  // Handle cover image upload
  const handleImageUpload = useCallback(
    (url: string) => {
      if (!session?.accessToken) {
        toast.error("Please sign in to upload cover image");
        router.push("/signin");
        return;
      }
      startTransition(async () => {
        try {
          const updateData: UpdateNovelRequest = { cover: url };
          const updateResponse = await updateNovelAction(
            novel_id,
            updateData,
            session
          );
          // console.log("🚀 ~ startTransition ~ updateResponse:", updateResponse);
          startTransition(() => {
            if (
              updateResponse?.status !== "success" ||
              !updateResponse.payload.data
            ) {
              toast.error(
                updateResponse?.payload.errors?.[0]?.message ||
                  "Failed to update cover image"
              );
            }
            updateField("cover", url);
            toast.success("Cover image updated successfully");
          });
        } catch (error: any) {
          // console.log("🚀 ~ startTransition ~ error:", error);
          toast.error(error.message || "Failed to upload cover image");
        }
      });
    },
    [session, novel_id, updateField, router]
  );
  const debounceUpdate = debounce(
    (key: keyof NovelDetailWithForm, value: any) => {
      updateField(key, value);
    },
    500
  );
  const handleReviewSubmitted = useCallback(
    (
      submission: ReviewSubmissionResponse,
      notes: string,
      submission_id: number
    ) => {
      updateField("submission_status", submission.submission_status);
      if (submission.submission_status === "approved") {
        updateField("is_published_to_app", true);
        if (
          submission.schadules_chapter_ids &&
          submission.schadules_chapter_ids?.length > 0
        ) {
          updateField(
            "chapters",
            chapters?.map((chapter) => {
              if (
                submission.schadules_chapter_ids?.includes(chapter.chapter_id)
              ) {
                return {
                  ...chapter,
                  is_published_to_app: true,
                };
              }
              return chapter;
            })
          );
        }
      }
      setSubmissionCtx((prev) => {
        const updatedSubmission = prev.find(
          (s) => s.submission_id === submission_id
        );

        if (updatedSubmission) {
          updatedSubmission.submission_status = submission.submission_status;

          // ✅ Pastikan reviews bukan null
          if (!updatedSubmission.reviews) {
            updatedSubmission.reviews = [];
          }

          updatedSubmission.reviews.push({
            created_at: convertToISOString(new Date()),
            notes: notes,
            review_id: submission.review_id,
            status: submission.submission_status as ReviewStatus,
          });
        }

        return [...prev];
      });
    },
    [novel_id, form.submissionNotes, updateField, setSubmissionCtx]
  );

  // Check if submission is already reviewed
  const isAlreadyReviewed = useMemo(() => {
    return ["approved", "rejected"].includes(submission_status);
  }, [submission_status]);
  const variantStatus: BadgeColor = useMemo(() => {
    return form.submission_status === "approved"
      ? "success"
      : form.submission_status === "rejected"
        ? "error"
        : "warning";
  }, [form.submission_status]);
  if (!payload) {
    return (
      <ErrorComponent error="Novel not found" title="Failed to load Novel" />
    );
  }
  const disableEditing = useMemo(() => {
    const role = session?.user?.role;
    const status = form.submission_status;

    const isAdminOrOfficial = role === "admin" || role === "official";
    const isUserOrCreator = role === "user" || role === "creator";
    const isInReview = status === "in_review";

    if (isAdminOrOfficial) return true;
    if (isUserOrCreator && isInReview) return true;

    return false;
  }, [form.submission_status, session?.user?.role]);

  const hintDescriptionField = useMemo(() => {
    if (form.submission_status !== "in_review") {
      if (form.description.length < 100) {
        return "Synopsis must be at least 100 characters";
      } else if (form.description.length > 6000) {
        return "Synopsis must be less than 6000 characters";
      }
    }
    return "";
  }, [form.description, form.submission_status]);
  const errorDescriptionField = useMemo(() => {
    return (
      form.submission_status !== "in_review" &&
      (form.description.length < 100 ||
        form.description.split(" ").length > 1000)
    );
  }, [form.description, form.submission_status]);
  const groupedMainGenres = useMemo(() => {
    return Object.groupBy(
      resolvedMainGenres ?? [],
      (item) => item.country_code
    );
  }, []);

  useEffect(() => {
    if (isLoading) {
      <LoadingToast
        title="Syncing Novel"
        description="Sync your Novel with our servers ...."
      />;
    }
  }, [isLoading]);

  return (
    <div className="mx-auto w-full max-w-6xl ">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <div className="sticky top-8 space-y-2">
            <NovelCoverImage
              novelId={novel_id.toString()}
              url={form.cover}
              onImageUploaded={handleImageUpload}
              inReview={disableEditing}
              session={session}
              isSupabaseAction={isSupabaseAction}
            />

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="light" color={variantStatus}>
                {capitalizeFirst(form.submission_status.replace("_", " "))}
              </Badge>
              <Badge
                variant={"light"}
                color={form.is_published_to_app ? "success" : "error"}
              >
                {form.is_published_to_app ? "Published" : "Not Published"}
              </Badge>
              <LabelOwnerShip is_collaborative={is_collaborative} />
            </div>
            <BannerAboutNovel session={session} novel={form} />
            {/* {resolvedGenres.length > 0 && (
              <HistoryPublishedDialog
                resolvedUnpublishedHistory={resolvedUnpublishedHistory}
              />
            )} */}
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="mb-6">
            <Title title={form.title} />
            <PenName penName={form.pen_name} />
          </div>

          <PreviewMetaData
            resolvedGenres={resolvedGenres}
            debounceUpdate={debounceUpdate}
            disableEditing={disableEditing}
            form={form}
            isUserOrCreator={isUserOrCreator}
            updateField={updateField}
            resolvedMainGenres={groupedMainGenres}
            hintDescriptionField={hintDescriptionField}
            showErrorDescription={errorDescriptionField}
          />

          <div className="mb-8">
            <NovelSubmissionProgress
              novel={form}
              role={session.user.role ?? "creator"}
            />
          </div>
          {!isUserOrCreator ? (
            form.submission_status === "approved" ? (
              <AdminActionForm
                novelTitle={payload.title}
                novelID={novel_id}
                actionType={
                  form.is_published_to_app ? "unpublish" : "republish"
                }
                activeSchadulePub={payload.active_schadule_sumary}
                session={session}
                chapters={form.chapters}
                onAction={(actionType) => {
                  // console.log("🚀 ~ actionType:", actionType);
                  if (actionType.type === "novel") {
                    if (actionType.action === "republish") {
                      toast.success("Novel Republished Successfully");
                      updateField("is_published_to_app", true);
                    } else {
                      toast.success("Novel Unpublish Successfully");
                      updateField("is_published_to_app", false);
                    }
                  }
                }}
              />
            ) : (
              form.submission_status !== "none" && (
                <AdminReviewForm
                  novelTitle={payload.title}
                  novelId={novel_id.toString()}
                  chapters={chapters || []}
                  onReviewSubmitted={handleReviewSubmitted}
                  isAlreadyReviewed={isAlreadyReviewed}
                  session={session}
                  payload={payload}
                />
              )
            )
          ) : (
            <UserSubmissionForm
              debounce={debounce}
              cover={form.cover}
              shoulld_reattempt={form.should_reattempt ?? false}
              novelId={novel_id}
              country_code={form.country_code}
              resolvedGenres={resolvedGenres}
              submissionNotes={form.submissionNotes}
              submissionStatus={form.submission_status}
              totalChapters={payload.chapters?.length ?? payload.total_chapters}
              description={form.description}
              session={session}
              genres={form.set_genres.map((x) => Number(x))}
              pen_name={form.pen_name}
              rate_age={form.rate_age ?? 18}
              title={form.title}
              originalTitle={payload.title}
              originalMainGenreId={payload.source_main_genre_id}
              main_genre_id={form.source_main_genre_id}
              originalGenres={payload.genres.map((g) => g.genre_id)}
              originalDescription={payload.description ?? ""}
              originalPenName={payload.pen_name ?? ""}
              originalRateAge={payload.rate_age ?? 18}
              onUpdateField={updateField}
              setSubmissionCtx={setSubmissionCtx}
              chapters={form.chapters}
            />
          )}
        </div>
      </div>
    </div>
  );
}

const Title = memo(({ title }: { title: string }) => (
  <>
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
      {title}
    </h1>
  </>
));

const PenName = memo(({ penName }: { penName: string }) => (
  <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">By {penName}</p>
));

type PreviewMetaDataProps = {
  disableEditing: boolean;
  form: NovelDetailWithForm;
  debounceUpdate: (key: keyof NovelDetailWithForm, value: any) => void;
  updateField: <K extends keyof NovelDetailWithForm>(
    field: K,
    value: NovelDetailWithForm[K]
  ) => void;
  isUserOrCreator: boolean;
  resolvedGenres: GenreResponse[];
  hintDescriptionField: string;
  showErrorDescription: boolean | undefined;
  resolvedMainGenres: Partial<Record<string, MainGenres[]>>;
};

export const PreviewMetaData = memo(
  ({
    disableEditing,
    form,
    debounceUpdate,
    updateField,
    isUserOrCreator,
    resolvedGenres,
    hintDescriptionField,
    showErrorDescription,
    resolvedMainGenres,
  }: PreviewMetaDataProps) => {
    if (disableEditing) {
      return (
        <Typography.Paragraph className="break-words flex flex-col gap-2 rounded-lg px-3 py-2 text-sm whitespace-pre-wrap my-6 leading-7 [&:not(:first-child)]:mt-6">
          {form.description}
        </Typography.Paragraph>
      );
    }

    return (
      <Fragment>
        <div className="mb-8">
          <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
            Title
            <Span level={3}>you can change this title before submit</Span>
          </Label>
          <Input
            onChange={(e) => debounceUpdate("title", e.target.value)}
            disabled={disableEditing}
            defaultValue={form.title}
          />
        </div>
        <div className="mb-8">
          <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
            Pen name
            <Span level={3}>as a default we use the author name</Span>
          </Label>
          <Input
            onChange={(e) => debounceUpdate("pen_name", e.target.value)}
            disabled={disableEditing}
            defaultValue={form.pen_name}
          />
        </div>
        <div className="mb-8">
          <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
            Rate Age
            <Span level={3}>(Age must be between 0 and 30 years)</Span>
          </Label>
          <motion.div className="pointer-events-auto relative">
            <Select
              name="rate_age"
              defaultValue={form?.rate_age?.toString() ?? undefined}
              disabled={!isUserOrCreator || disableEditing}
              onValueChange={(value) => debounceUpdate("rate_age", value)}
              // onChange={(e) => debounceUpdate("rate_age", e)}
            >
              <SelectTrigger className="mt-1 w-full border-gray-300 dark:border-gray-600 rounded-md">
                <SelectValue placeholder="Select age rating" />
              </SelectTrigger>
              <SelectContent>
                {Constant.RATE_AGE.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>
        <div className="mb-8">
          <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
            Status
            <Span level={3}>(Status must be between complete and ongoing)</Span>
          </Label>
          <motion.div className="pointer-events-auto relative ">
            <Select
              name="status"
              defaultValue={form?.status?.toString() ?? undefined}
              disabled={!isUserOrCreator || disableEditing}
              onValueChange={(value) => debounceUpdate("status", value)}
            >
              <SelectTrigger className="mt-1 w-full border-gray-300 dark:border-gray-600 rounded-md">
                <SelectValue placeholder="Select age rating" />
              </SelectTrigger>
              <SelectContent>
                {Constant.NOVEL_STATAUS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>
        {resolvedMainGenres && (
          <div className="mb-8">
            <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
              Main Genre
            </Label>
            <Select
              name="main_genre"
              defaultValue={form?.source_main_genre_id?.toString() ?? undefined}
              onValueChange={(value) =>
                debounceUpdate("source_main_genre_id", value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue
                  className="w-full"
                  placeholder="Select main genre"
                />
              </SelectTrigger>
              <SelectContent>
                {resolvedMainGenres &&
                  Object.entries(resolvedMainGenres).map(
                    ([groupName, mainGenres]) => (
                      <SelectGroup key={groupName}>
                        <SelectLabel>
                          {Constant.GENRES_ALIAS[
                            groupName as keyof typeof Constant.GENRES_ALIAS
                          ] ?? "Group by"}
                        </SelectLabel>
                        {mainGenres?.map((item) => (
                          <SelectItem
                            key={item.main_genre_id}
                            value={item.main_genre_id.toString()}
                          >
                            {item.name + " (Gender: " + item.gender + ")"}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    )
                  )}
              </SelectContent>
            </Select>
          </div>
        )}
        {resolvedGenres && (
          <div className="mb-8">
            <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
              Genres
            </Label>

            <MultiSelect<GenreResponse>
              data={resolvedGenres}
              defaultValue={form.genres.map((g) => String(g.genre_id)) ?? []}
              disabled={!isUserOrCreator || disableEditing}
              name="genres"
              getLabel={(genre) => `${genre.name} (Gender: ${genre.gender})`}
              getValue={(genre) => String(genre.genre_id)}
              groupBy={["country_code"]}
              onValueChange={(value) => debounceUpdate("description", value)}
              placeholder="Select genres"
              groupAliases={Constant.GENRES_ALIAS}
            />
          </div>
        )}
        <div className="mb-8">
          <Label className="mb-3 text-xl font-semibold text-gray-800 dark:text-white">
            Synopsis
          </Label>

          <TextArea
            defaultValue={form.description}
            error={showErrorDescription}
            hint={hintDescriptionField}
            onChange={(value) => debounceUpdate("description", value)}
            rows={6}
            disabled={disableEditing}
          />
        </div>
      </Fragment>
    );
  }
);

const LabelOwnerShip = memo(
  ({ is_collaborative }: { is_collaborative: boolean }) => (
    <Fragment>
      {is_collaborative ? (
        <Badge>Collaborative</Badge>
      ) : (
        <Badge variant="light" color="info">
          Own Project
        </Badge>
      )}
    </Fragment>
  )
);
