// // components/AdminReviewForm.tsx
// "use client";

// import useUserSession from "@/src/config/firebase/hooks/useUserSession";
// import FirestoreMethod from "@/src/config/firebase/service/novel";
// import { ReviewStatus } from "@/src/types/novel";
// import { useCallback, useEffect, useState } from "react";
// import { toast } from "sonner";
// import TextArea from "../../form/input/TextArea";
// import ComponentCard from "../../common/ComponentCard";
// import Button from "../../ui/button/Button";
// import Label from "../../form/Label";
// import Radio from "../../form/input/Radio";
// import { Send } from "lucide-react";
// import { ReviewFormSkeleton } from "../../skeleton/AdminFormSkeleton";

// interface AdminReviewFormProps {
//   novelId: string;
//   submissionId: string;
//   onReviewSubmitted: (status: ReviewStatus) => void;
//   isAlreadyReviewed: boolean;
// }

// export default function AdminReviewForm({
//   novelId,
//   submissionId,
//   onReviewSubmitted,
//   isAlreadyReviewed,
// }: AdminReviewFormProps) {
//   const { user } = useUserSession(null);
//   const [submissionNotes, setSubmissionNotes] = useState("");
//   const [notes, setNotes] = useState("");
//   const [status, setStatus] = useState<ReviewStatus>("approved");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isReviewed, setIsReviewed] = useState<boolean>(isAlreadyReviewed);
//   const statusOptions: { value: ReviewStatus; label: string }[] = [
//     { value: "approved", label: "Approve" },
//     { value: "rejected", label: "Reject" },
//   ];
//   useEffect(() => {
//     const fetchSubmissionData = async () => {
//       try {
//         setIsLoading(true);
//         const data = await FirestoreMethod.getSubmissionById(
//           novelId,
//           submissionId
//         );
//         setSubmissionNotes(
//           data?.submissionNotes || "No submission notes available"
//         );
//       } catch (error) {
//         console.error("Failed to fetch submission:", error);
//         setSubmissionNotes("the authors not includeds any specific notes");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchSubmissionData();
//   }, [novelId, submissionId]);
//   const handleStatusChange = useCallback((newStatus: ReviewStatus) => {
//     setStatus(newStatus);
//   }, []);

//   const handleNotesChange = useCallback((e: string) => {
//     setNotes(e);
//   }, []);

//   const handleSubmit = useCallback(async () => {
//     if (isAlreadyReviewed) {
//       toast.error("This submission has already been reviewed");
//     }
//     if (!user.auth) {
//       toast.error("Please sign in as admin to submit a review");
//       return;
//     }
//     if (!notes.trim()) {
//       toast.error("Please provide review notes");
//       return;
//     }
//     if (!submissionId) {
//       toast.error("Submission not found");
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       await FirestoreMethod.reviewNovel(
//         novelId,
//         submissionId,
//         user.auth.uid,
//         status,
//         notes
//       );
//       onReviewSubmitted(status);

//       toast.success("Review submitted successfully");
//     } catch (error) {
//       console.error(error);
//       toast.error(
//         error instanceof Error ? error.message : "Failed to submit review"
//       );
//     } finally {
//       setIsSubmitting(false);
//       setIsReviewed(true);
//     }
//   }, [user.auth, notes, novelId, submissionId, status, onReviewSubmitted]);

//   if (isLoading) {
//     return <ReviewFormSkeleton />;
//   }

//   return (
//     <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-colors dark:border-gray-800 dark:bg-gray-900">
//       <div className="mb-4">
//         <ComponentCard
//           title="Review Submission"
//           desc={
//             submissionNotes ?? "the authors not includeds any specific notes"
//           }
//           className="dark:bg-gray-800"
//         >
//           <ComponentCard
//             title="Your Feedback"
//             desc="Please ensure that you submit with clear objectives and include any relevant notes or additional feedback."
//             className="dark:bg-gray-800"
//           >
//             <TextArea
//               onChange={handleNotesChange}
//               rows={6}
//               value={notes}
//               disabled={isSubmitting || isReviewed}
//               placeholder="Provide constructive feedback for the author..."
//               className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
//             />
//           </ComponentCard>
//         </ComponentCard>
//       </div>

//       <div className="mb-4">
//         <Label className="dark:text-gray-300">Status</Label>
//         <div className="flex flex-wrap gap-4">
//           {statusOptions.map((option) => (
//             <Radio
//               key={option.value}
//               label={option.label}
//               name="review-status"
//               id={option.value}
//               value={option.value}
//               checked={status === option.value}
//               onChange={() => handleStatusChange(option.value)}
//               disabled={isSubmitting || isReviewed}
//               className="dark:text-gray-300"
//             />
//           ))}
//         </div>
//       </div>

//       <Button
//         size="full"
//         onClick={handleSubmit}
//         startIcon={<Send className="h-4 w-4" />}
//         isLoading={isSubmitting}
//         disabled={isSubmitting || isReviewed}
//         className="dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus-visible:ring-blue-500"
//       >
//         Submit Review
//       </Button>
//     </div>
//   );
// }
