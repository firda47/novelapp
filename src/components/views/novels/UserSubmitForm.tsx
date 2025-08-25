"use client";

import { useCallback, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChapterDetail,
  GenreResponse,
  ReSubmitNovelRequest,
  ReviewDetail,
  SubmissionHistoryResponse,
  SubmitNovelRequest,
  UpdateNovelRequest,
} from "@/src/lib/dtos/novel-dto";
import { toast } from "sonner";
import { NovelDetailWithForm } from "./NovelDetail";
import { SubmissionStatus } from "@/src/types/novel";
import { ChevronDown, ChevronLeftIcon, Send, Text } from "lucide-react";
import TextArea from "../../form/input/TextArea";
import Button from "../../ui/button/Button";
import { cn } from "@/lib/utils";
import ContainerIcons from "../../atoms/ContainerIcon";
import {
  reSubmitNovelAction,
  submitNovelAction,
  updateNovelAction,
} from "@/src/lib/action/novel-action";
import { Session } from "next-auth";
import { ChildrenProps } from "@/src/types";
import Label from "../../form/Label";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitNovelRequestSchema } from "@/src/lib/validations/novel-validation";
import { ChapterOrder } from "../../ui/sort/parent-sort-item";
import { useZodToastErrors } from "@/src/hooks/useZodToaster";
import { Card } from "@/components/ui/card";
// Types
interface UserSubmissionFormProps {
  novelId: number;
  debounce: <T extends (...args: any[]) => void>(
    fn: T,
    delay: number
  ) => (...args: Parameters<T>) => void;
  submissionNotes: string;
  submissionStatus: SubmissionStatus;
  totalChapters: number;
  description: string;
  session: Session;
  genres: number[];
  cover: string;
  pen_name: string;
  title: string;
  rate_age: number;
  main_genre_id: number;
  originalGenres: number[];
  originalDescription: string;
  originalPenName: string;
  chapters?: ChapterDetail[];
  originalRateAge: number;
  resolvedGenres: GenreResponse[];
  shoulld_reattempt: boolean;
  country_code: string;
  originalTitle: string;
  originalMainGenreId: number;
  onUpdateField: (field: any, value: any) => void;
  setSubmissionCtx: (
    fn: (prev: SubmissionHistoryResponse[]) => SubmissionHistoryResponse[]
  ) => void;
}
const validateForm = (
  form: NovelDetailWithForm,
  totalChapters: number
): { isValid: boolean; error?: string } => {
  if (!form.cover) {
    return { isValid: false, error: "Please upload a cover image" };
  }
  if (
    form.description.length <= 100 ||
    form.description.split(" ").length >= 1000
  ) {
    return {
      isValid: false,
      error: "Synopsis must be at least 100 and greater than 1000 characters",
    };
  }

  if (totalChapters < 4) {
    return {
      isValid: false,
      error: "Please create at least 4 chapters before submitting",
    };
  }
  return { isValid: true };
};
// Component
// export default function UserSubmissionForm({
//   novelId,
//   debounce,
//   submissionNotes,
//   submissionStatus,
//   totalChapters,
//   description,
//   session,
//   genres,
//   pen_name,
//   rate_age,
//   originalGenres,
//   originalDescription,
//   originalPenName,
//   originalRateAge,
//   originalMainGenreId,
//   originalTitle,
//   cover,
//   onUpdateField,
//   shoulld_reattempt,
//   resolvedGenres,
//   title,
//   main_genre_id,
//   chapters,
//   setSubmissionCtx,
//   country_code,
// }: UserSubmissionFormProps) {
//   const [isSubmitting, startTransition] = useTransition();
//   const router = useRouter();
//   const [isExpanded, setIsExpanded] = useState(false);
//   const hasChangesRef = useRef(false);
//   // Determine submit type

//   // Button text based on submit type

//   // Update novel details (excluding cover)
// const updateNovelDetails = useCallback(async (): Promise<void> => {
//   try {
//     const currentGenres = [...genres].sort();
//     const origGenres = [...originalGenres].sort();

//     const hasChanges =
//       description !== originalDescription ||
//       pen_name !== originalPenName ||
//       rate_age !== originalRateAge ||
//       title !== originalTitle ||
//       main_genre_id !== originalMainGenreId ||
//       origGenres.length !== currentGenres.length ||
//       origGenres.some((id, idx) => id !== currentGenres[idx]);

//     hasChangesRef.current = hasChanges;
//     if (!hasChanges) {
//       toast.info("No changes to save");
//       return;
//     }

//     if (!session.accessToken) {
//       throw new Error("Authentication required");
//     }

//     const updateData: UpdateNovelRequest = {
//       description,
//       pen_name,
//       rate_age,
//       genres,
//       title,
//       main_genre_id,
//     };
//     const invalidGenre = genres.find((genreId) => {
//       const genre = resolvedGenres.find(
//         (g) => g.genre_id === Number(genreId)
//       );
//       return !genre || genre.country_code !== country_code.toLowerCase();
//     });
//     if (invalidGenre) {
//       throw new Error(
//         "One or more selected genres are invalid and do not match the selected country."
//       );
//     }

//     const updateResponse = await updateNovelAction(
//       novelId,
//       updateData,
//       session
//     );
//     startTransition(() => {
//       if (
//         updateResponse?.status !== "success" ||
//         !updateResponse.payload.data
//       ) {
//         toast.error(`Failed to update novel : ${updateResponse?.message}`);
//         throw new Error(updateResponse?.message);
//       }

//       toast.success(updateResponse.message);
//     });
//   } catch (err: any) {
//     toast.error(err?.message || "Failed to update novel");
//     throw err;
//   }
// }, [
//   description,
//   pen_name,
//   rate_age,
//   genres,
//   main_genre_id,
//   originalDescription,
//   originalPenName,
//   originalRateAge,
//   originalGenres,
//   novelId,
//   session,
// ]);
// const submitType = useMemo(():
//   | "submit"
//   | "resubmit"
//   | "in_review"
//   | "published"
//   | "republished_chapter" => {
//   if (shoulld_reattempt) {
//     return "submit";
//   }
//   if (submissionStatus === "in_review") {
//     return "in_review";
//   }
//   if (submissionStatus === "approved") {
//     return "published";
//   }
//   return ["rejected"].includes(submissionStatus) ? "resubmit" : "submit";
// }, [submissionStatus, shoulld_reattempt]);

// // Handle first submission
// const handleFirstSubmit = useCallback(async (): Promise<void> => {
//   try {
//     if (!session.accessToken) {
//       toast.error("Authentication required, Please Logged in to Continue");
//     }

//     const submitData: SubmitNovelRequest = {
//       submission_notes: submissionNotes as string,
//     };
//     const submitResponse = await submitNovelAction(
//       novelId,
//       submitData,
//       session
//     );
//     startTransition(() => {
//       if (
//         submitResponse?.status !== "success" ||
//         !submitResponse.payload.data
//       ) {
//         toast.error(
//           submitResponse?.payload.errors?.[0]?.message ||
//             "Failed to submit novel"
//         );
//         return;
//       }
//       startTransition(() => {
//         onUpdateField("submission_status", "in_review");
//         onUpdateField("should_reattempt", false);
//         toast.success(
//           `Your novel has been ${submitType === "resubmit" ? "re-submitted" : "submitted"} for review`
//         );
//         setSubmissionCtx((prev) => [
//           ...prev,
//           {
//             reviews: [] as ReviewDetail[],
//             source_novel_id: novelId,
//             submission_id:
//               submitResponse.payload.data?.submission_id ?? undefined,
//             submission_notes: submissionNotes,
//             submission_status:
//               submitResponse.payload.data?.submission_status ?? "in_review",
//             submitted_at: new Date().toISOString(),
//           } as SubmissionHistoryResponse,
//         ]);
//       });
//     });
//   } catch (err: any) {
//     toast.error(err?.message || "Failed to submit novel");
//   }
// }, [submissionNotes, novelId, session, setSubmissionCtx, shoulld_reattempt]);

// // Handle resubmit
// const handleResubmit = useCallback(() => {
//   startTransition(async () => {
//     try {
//       if (!session.accessToken) {
//         throw new Error("Authentication required");
//       }
//       const resubmitData: ReSubmitNovelRequest = {
//         submission_notes: submissionNotes,
//       };
//       const resubmitResponse = await reSubmitNovelAction(
//         novelId,
//         resubmitData,
//         session
//       );
//       startTransition(async () => {
//         if (
//           resubmitResponse?.status !== "success" ||
//           !resubmitResponse.payload.data
//         ) {
//           toast.error(
//             resubmitResponse?.payload.errors?.[0]?.message ||
//               "Failed to resubmit novel"
//           );
//           return;
//         }

//         onUpdateField("submission_status", "in_review");
//         toast.success(
//           `Your novel has been ${submitType === "resubmit" ? "re-submitted" : "submitted"} for review`
//         );
//         setSubmissionCtx((prev) => [
//           ...prev,
//           {
//             reviews: [] as ReviewDetail[],
//             source_novel_id: novelId,
//             submission_id:
//               resubmitResponse.payload.data?.submission_id ?? undefined,
//             submission_notes: submissionNotes,
//             submission_status:
//               resubmitResponse.payload.data?.submission_status ?? "in_review",
//             submitted_at: new Date().toISOString(),
//           } as SubmissionHistoryResponse,
//         ]);
//       });
//     } catch (err: any) {
//       toast.error(err?.message || "Failed to resubmit novel");
//     }
//   });
// }, [submissionNotes, shoulld_reattempt, novelId, session, setSubmissionCtx]);

// // Main submit handler
// const handleSubmit = useCallback(async () => {
//   if (!session.accessToken) {
//     toast.error("Required to sign in!");
//     router.push("/signin");
//     return;
//   }

//   // Validate form
//   const validation = validateForm(
//     {
//       description,
//       submission_status: submissionStatus,
//       set_genres: genres,
//       pen_name,
//       rate_age,
//       cover,
//     } as any,
//     totalChapters
//   );

//   if (!validation.isValid) {
//     toast.error(validation.error, {
//       action: validation.error?.includes("4 chapters")
//         ? {
//             label: "Continue Now",
//             onClick: () =>
//               router.push(`/work-space/novel/${novelId}/chapter/first/edit`),
//           }
//         : undefined,
//     });
//     return;
//   }
//   startTransition(async () => {
//     try {
//       // Update novel details
//       await updateNovelDetails();

//       if (
//         submissionStatus !== "rejected" &&
//         !shoulld_reattempt &&
//         !hasChangesRef.current
//       ) {
//         toast.error(
//           "You cannot request novel review because your novel has no changes."
//         );
//         return;
//       }
//       if (submitType === "submit") {
//         return await handleFirstSubmit();
//       } else if (submitType === "resubmit") {
//         return handleResubmit();
//       }
//     } catch (error: any) {
//       toast.error(error.message || "An unexpected error occurred");
//     }
//   });
// }, [
//   session,
//   description,
//   submissionStatus,
//   genres,
//   pen_name,
//   rate_age,
//   totalChapters,
//   submitType,
//   router,
//   updateNovelDetails,
//   handleFirstSubmit,
//   handleResubmit,
//   onUpdateField,
//   hasChangesRef,
// ]);
// const debouncecSubmissionNotes = debounce((value: string) => {
//   onUpdateField("submissionNotes", value);
// }, 500);

// const errorDescriptionFields = useMemo(() => {
//   return submissionNotes.split(" ").length > 6000;
// }, [submissionNotes]);

// const shouldDisabled = useMemo(() => {
//   return !shoulld_reattempt && submissionStatus === "in_review";
// }, [submissionStatus, shoulld_reattempt]);

// const buttonText = useMemo(() => {
//   return shoulld_reattempt
//     ? "Re Published"
//     : submitType === "in_review"
//       ? "Go Back"
//       : submitType === "resubmit"
//         ? "Re-submit"
//         : "Submit for Review";
// }, [submitType, shoulld_reattempt]);

//   return (
//     <LayoutForm>
//       <div className="space-y-4">
//         <motion.button
//           type="button"
//           onClick={() => setIsExpanded(!isExpanded)}
//           whileHover={{ scale: 1.01 }}
//           className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
//         >
//           <div className="flex items-center gap-2">
//             <Label>Submission Notes</Label>
//           </div>
//           <motion.span
//             animate={{ rotate: isExpanded ? 180 : 0 }}
//             transition={{ duration: 0.2 }}
//           >
//             <ChevronDown />
//           </motion.span>
//         </motion.button>
//         <AnimatePresence>
//           {isExpanded && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.2 }}
//             >
//               <TextArea
//                 defaultValue={submissionNotes}
//                 onChange={debouncecSubmissionNotes}
//                 rows={6}
//                 hint="Synopsis must be less than 6000 characters"
//                 error={errorDescriptionFields}
//                 placeholder="Provide notes for your submission..."
//                 disabled={shouldDisabled}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       <motion.div
//         className="my-3"
//         whileHover={!isSubmitting ? { scale: 1.01 } : {}}
//         whileTap={!isSubmitting ? { scale: 0.99 } : {}}
//       >
//         <Button
//           size="full"
//           startIcon={
//             submissionStatus === "in_review" ||
//             submissionStatus === "approved" ? (
//               <Send />
//             ) : (
//               <ChevronLeftIcon />
//             )
//           }
//           onClick={() =>
//             !shoulld_reattempt && submissionStatus === "in_review"
//               ? router.back()
//               : handleSubmit()
//           }
//           isLoading={isSubmitting}
//           disabled={shouldDisabled}
//           className={cn(
//             "rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
//             isSubmitting && "opacity-50 cursor-not-allowed"
//           )}
//         >
//           {buttonText}
//         </Button>
//       </motion.div>
//     </LayoutForm>
//   );

// }

export function UserSubmissionForm({
  novelId,
  debounce,
  submissionNotes,
  submissionStatus,
  totalChapters,
  description,
  session,
  genres,
  pen_name,
  rate_age,
  originalGenres,
  originalDescription,
  originalPenName,
  originalRateAge,
  originalMainGenreId,
  originalTitle,
  cover,
  onUpdateField,
  shoulld_reattempt,
  resolvedGenres,
  title,
  main_genre_id,
  chapters,
  setSubmissionCtx,
  country_code,
}: UserSubmissionFormProps) {
  const router = useRouter();
  const errorValidation = useZodToastErrors();
  const form = useForm<SubmitNovelRequest>({
    resolver: zodResolver(SubmitNovelRequestSchema),
    defaultValues: {
      submission_notes: submissionNotes,
      chapter_order: chapters?.map((ch) => ch.chapter_id) ?? [],
    },
  });
  const hasChangesRef = useRef(false);
  const [isSubmitting, startTransition] = useTransition();
  const [isExpanded, setIsExpanded] = useState(false);

  const updateNovelDetails = useCallback(async (): Promise<void> => {
    try {
      const currentGenres = [...genres].sort();
      const origGenres = [...originalGenres].sort();

      const hasChanges =
        description !== originalDescription ||
        pen_name !== originalPenName ||
        rate_age !== originalRateAge ||
        title !== originalTitle ||
        main_genre_id !== originalMainGenreId ||
        origGenres.length !== currentGenres.length ||
        origGenres.some((id, idx) => id !== currentGenres[idx]);

      hasChangesRef.current = hasChanges;
      if (!hasChanges) {
        toast.info("No changes to save");
        return;
      }

      if (!session.accessToken) {
        throw new Error("Authentication required");
      }

      const updateData: UpdateNovelRequest = {
        description,
        pen_name,
        rate_age,
        genres,
        title,
        main_genre_id,
      };
      const invalidGenre = genres.find((genreId) => {
        const genre = resolvedGenres.find(
          (g) => g.genre_id === Number(genreId)
        );
        return !genre || genre.country_code !== country_code.toLowerCase();
      });
      if (invalidGenre) {
        throw new Error(
          "One or more selected genres are invalid and do not match the selected country."
        );
      }

      const updateResponse = await updateNovelAction(
        novelId,
        updateData,
        session
      );
      startTransition(() => {
        if (
          updateResponse?.status !== "success" ||
          !updateResponse.payload.data
        ) {
          toast.error(`Failed to update novel : ${updateResponse?.message}`);
          throw new Error(updateResponse?.message);
        }

        toast.success(updateResponse.message);
      });
    } catch (err: any) {
      toast.error(err?.message || "Failed to update novel");
      throw err;
    }
  }, [
    description,
    pen_name,
    rate_age,
    genres,
    main_genre_id,
    originalDescription,
    originalPenName,
    originalRateAge,
    originalGenres,
    novelId,
    session,
  ]);
  const submitType: "submit" | "resubmit" | "in_review" = useMemo(() => {
    if (shoulld_reattempt) {
      return "submit";
    }
    if (submissionStatus === "in_review") {
      return "in_review";
    }
    if (submissionStatus === "approved") {
      return "submit";
    }
    return ["rejected"].includes(submissionStatus) ? "resubmit" : "submit";
  }, [submissionStatus, shoulld_reattempt]);

  // Handle first submission
  const handleFirstSubmit = useCallback(
    async (
      submission_notes: string,
      chapter_order?: number[]
    ): Promise<void> => {
      try {
        // console.log("First Submit Request Started");

        if (!session.accessToken) {
          toast.error("Authentication required, Please Logged in to Continue");
        }
        // console.log("Finished Step 1");

        const submitData: SubmitNovelRequest = {
          submission_notes,
          chapter_order,
        };
        const submitResponse = await submitNovelAction(
          novelId,
          submitData,
          session
        );
        // console.log("🚀 ~ submitResponse:", submitResponse);
        startTransition(() => {
          if (
            submitResponse?.status !== "success" ||
            !submitResponse.payload.data
          ) {
            toast.error(
              submitResponse?.payload.errors?.[0]?.message ||
                "Failed to submit novel"
            );
            return;
          }
          startTransition(() => {
            onUpdateField("submission_status", "in_review");
            onUpdateField("should_reattempt", false);
            toast.success(
              `Your novel has been ${submitType === "resubmit" ? "re-submitted" : "submitted"} for review`
            );
            setSubmissionCtx((prev) => [
              ...prev,
              {
                reviews: [] as ReviewDetail[],
                source_novel_id: novelId,
                submission_id:
                  submitResponse.payload.data?.submission_id ?? undefined,
                submission_notes: submissionNotes,
                submission_status:
                  submitResponse.payload.data?.submission_status ?? "in_review",
                submitted_at: new Date().toISOString(),
              } as SubmissionHistoryResponse,
            ]);
          });
        });
      } catch (err: any) {
        toast.error(err?.message || "Failed to submit novel");
      }
    },
    [submissionNotes, novelId, session, setSubmissionCtx, shoulld_reattempt]
  );

  // Handle resubmit
  const handleResubmit = useCallback(
    (submission_notes: string, chapter_order?: number[]) => {
      startTransition(async () => {
        try {
          if (!session.accessToken) {
            throw new Error("Authentication required");
          }
          const resubmitData: ReSubmitNovelRequest = {
            submission_notes,
            chapter_order,
          };
          const resubmitResponse = await reSubmitNovelAction(
            novelId,
            resubmitData,
            session
          );
          startTransition(async () => {
            if (
              resubmitResponse?.status !== "success" ||
              !resubmitResponse.payload.data
            ) {
              toast.error(
                resubmitResponse?.payload.errors?.[0]?.message ||
                  "Failed to resubmit novel"
              );
              return;
            }

            onUpdateField("submission_status", "in_review");
            toast.success(
              `Your novel has been ${submitType === "resubmit" ? "re-submitted" : "submitted"} for review`
            );
            setSubmissionCtx((prev) => [
              ...prev,
              {
                reviews: [] as ReviewDetail[],
                source_novel_id: novelId,
                submission_id:
                  resubmitResponse.payload.data?.submission_id ?? undefined,
                submission_notes: submissionNotes,
                submission_status:
                  resubmitResponse.payload.data?.submission_status ??
                  "in_review",
                submitted_at: new Date().toISOString(),
              } as SubmissionHistoryResponse,
            ]);
          });
        } catch (err: any) {
          toast.error(err?.message || "Failed to resubmit novel");
        }
      });
    },
    [submissionNotes, shoulld_reattempt, novelId, session, setSubmissionCtx]
  );
  const debouncecSubmissionNotes = debounce((value: string) => {
    form.setValue("submission_notes", value);
  }, 500);
  // Main submit handler

  const shouldDisabled = useMemo(() => {
    return !shoulld_reattempt && submissionStatus === "in_review";
  }, [submissionStatus, shoulld_reattempt]);

  const buttonText = useMemo(() => {
    return shoulld_reattempt
      ? "Re Published"
      : submitType === "in_review"
        ? "Go Back"
        : submitType === "resubmit"
          ? "Re-submit"
          : "Submit for Review";
  }, [submitType, shoulld_reattempt]);

  const onSubmit = (values: SubmitNovelRequest) => {
    // console.log("🚀 ~ onSubmit ~ values:", values);
    startTransition(async () => {
      if (!session.accessToken) {
        toast.error("Required to sign in!");
        router.push("/signin");
        return;
      }

      // Validate form
      const validation = validateForm(
        {
          description,
          submission_status: submissionStatus,
          set_genres: genres,
          pen_name,
          rate_age,
          cover,
        } as any,
        totalChapters
      );
      if (!validation.isValid) {
        toast.error(validation.error, {
          action: validation.error?.includes("4 chapters")
            ? {
                label: "Continue Now",
                onClick: () =>
                  router.push(
                    `/work-space/novel/${novelId}/chapter/first/edit`
                  ),
              }
            : undefined,
        });
        return;
      }
      // console.log("🚀 ~ onSubmit ~ values:", values);
      // if (
      //   submissionStatus !== "rejected" &&
      //   !shoulld_reattempt &&
      //   !hasChangesRef.current
      // ) {
      //   toast.error(
      //     "You cannot request novel review because your novel has no changes."
      //   );
      //   return;
      // }
      // Update submission notes
      startTransition(async () => {
        try {
          // Update novel details
          await updateNovelDetails();
          if (
            submissionStatus !== "rejected" &&
            !shoulld_reattempt &&
            !hasChangesRef.current
          ) {
            toast.error(
              "You cannot request novel review because your novel has no changes."
            );
            return;
          }
          // console.log(
          //   "Prepare to Running Proces For Subbmission with Type",
          //   submitType
          // );
          if (submitType === "submit") {
            return await handleFirstSubmit(
              values.submission_notes ?? "",
              values.chapter_order
            );
          } else if (submitType === "resubmit") {
            return handleResubmit(
              values.submission_notes ?? "",
              values.chapter_order
            );
          }
        } catch (error: any) {
          console.log("🚀 ~ startTransition ~ error:", error);

          toast.error(error.message || "An unexpected error occurred");
        }
      });
    });
  };

  const handleOrderChange = (newOrder: number[]) => {
    form.setValue("chapter_order", newOrder);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, (err) => errorValidation(err))}
        className="space-y-6"
      >
        {/* Chapter Order Section */}
        {chapters && chapters?.length > 0 && (
          <FormField
            control={form.control}
            name="chapter_order"
            render={({ field }) => (
              <FormItem>
                <ChapterOrder
                  chapters={chapters as ChapterDetail[]}
                  onOrderChange={handleOrderChange}
                />
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Submission Notes Section */}
        <div className="space-y-4">
          <motion.button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.01 }}
            className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            <div className="flex items-center gap-2">
              <Label>Submission Notes</Label>
            </div>
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown />
            </motion.span>
          </motion.button>

          {isExpanded && (
            <FormField
              control={form.control}
              name="submission_notes"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <TextArea
                      {...field}
                      rows={6}
                      placeholder="Provide notes for your submission..."
                      className="resize-none"
                      onChange={debouncecSubmissionNotes}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        {/* Submit Button */}
        <Button
          size="full"
          startIcon={
            submissionStatus === "in_review" ||
            submissionStatus === "approved" ? (
              <Send />
            ) : (
              <ChevronLeftIcon />
            )
          }
          type="submit"
          isLoading={isSubmitting}
          disabled={shouldDisabled}
          className={cn(
            "rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
            isSubmitting && "opacity-50 cursor-not-allowed"
          )}
        >
          {buttonText}
        </Button>
      </form>
    </Form>
  );
}

function LayoutForm({ children }: ChildrenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative  space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-start gap-4">
        <ContainerIcons className="w-8 h-8" variant="blue">
          <Text className="size-4 md:size-2" />
        </ContainerIcons>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Submission Notes
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Provide notes regarding this submission to be reviewed by our team.
            We appreciate your feedback.{" "}
          </p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}
