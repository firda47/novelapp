// import { Novel } from "@/src/types/novel";
// import { formatDate } from "@fullcalendar/core/index.js";
// import Badge from "../../ui/badge/Badge";
// import { PlusIcon } from "@/src/icons";
// import Image from "next/image";
// import ResponsiveImage from "../../ui/images/ResponsiveImage";

// export function NovelReviewHeader({ novel }: { novel: Novel }) {
//   return (
//     <div className="w-full mb-6">
//       {/* Main Header Row */}
//       <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
//         <div className="flex items-start gap-4">
//           {novel.coverImage && (
//             <div className="w-16 h-24 md:w-20 md:h-28 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 dark:border-gray-700">
//               <ResponsiveImage
//                 url={novel.coverImage}
//                 // alt={`${novel.title} cover`}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           )}

//           <div>
//             <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
//               {novel.title}
//             </h1>
//             <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
//               {novel.synopsis}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Stats Row */}
//       <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
//         <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
//           <p className="text-gray-500 dark:text-gray-400">Chapters</p>
//           <p className="font-medium dark:text-white">{novel.totalChapters}</p>
//         </div>
//         <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
//           <p className="text-gray-500 dark:text-gray-400">Words</p>
//           <p className="font-medium dark:text-white">
//             {novel.totalWords?.toLocaleString() || "0"}
//           </p>
//         </div>
//         <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
//           <p className="text-gray-500 dark:text-gray-400">Created</p>
//           <p className="font-medium dark:text-white">
//             {formatDate(novel.createdAt)}
//           </p>
//         </div>
//         <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
//           <p className="text-gray-500 dark:text-gray-400">Updated</p>
//           <p className="font-medium dark:text-white">
//             {formatDate(novel.updatedAt)}
//           </p>
//         </div>
//       </div>

//       {/* Collaborators (if applicable) */}
//       {novel.isCollaborative && novel.collaborators?.length > 0 && (
//         <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//           <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
//             Collaborators
//           </p>
//           <div className="flex flex-wrap gap-2"></div>
//         </div>
//       )}
//     </div>
//   );
// }
