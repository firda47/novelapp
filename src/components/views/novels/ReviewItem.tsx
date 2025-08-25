// import { Review } from "@/src/types/novel";
// import FormattedDate from "../../atoms/FormattedDate";
// import StatusBadge from "../../atoms/StatusBadge";

// export default function ReviewItem({ review }: { review: Review }) {
//   return (
//     <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
//       <div className="flex items-center justify-between">
//         <div>
//           <StatusBadge status={review.status} type="review" />
//         </div>
//         <p className="text-sm text-gray-500 dark:text-gray-400">
//           <FormattedDate date={review.createdAt} />
//         </p>
//       </div>

//       <div className="mt-3">
//         <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
//           Reviewer Notes
//         </h5>
//         <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
//           {review.notes || "No notes provided"}
//         </p>
//       </div>
//     </div>
//   );
// }
