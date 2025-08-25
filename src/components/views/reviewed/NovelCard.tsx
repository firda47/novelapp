// import { GenreNovel, Novel } from "@/src/types/novel";
// import { Badge, BedSingle, GroupIcon } from "lucide-react";
// import { memo } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import Span from "../../atoms/Span";
// import { truncateText } from "@/src/utils/text";
// import { FormattedDate } from "../../atoms/FormattedDate";

// const NovelCard = memo(
//   ({
//     novel,
//     isAdminView = false,
//     pageTitle,
//   }: {
//     novel: Novel;
//     pageTitle?: string;
//     isAdminView?: boolean;
//   }) => {
//     console.log("PAGETITLE  ", pageTitle);
//     const redirectUrl = pageTitle?.startsWith("Published Novels")
//       ? "/dashboard/novels/admin/publish-upload/" + novel.id
//       : isAdminView
//       ? "/dashboard/novels/admin/reviews/" + novel.id
//       : `/dashboard/novels/submit/${novel.id}`;

//     const getGenreColor = (genre: GenreNovel) => {
//       switch (genre) {
//         case "romance":
//           return "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200";
//         case "horror":
//           return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
//         case "historical-fiction":
//           return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
//         case "science-fiction":
//           return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
//         case "fantasy":
//           return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
//         case "mystery":
//           return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200";
//         case "thriller":
//           return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
//         case "young-adult":
//           return "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200";
//         case "dystopian":
//           return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
//         case "adventure":
//           return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
//         case "literary-fiction":
//           return "bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
//         case "non-fiction":
//           return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
//         case "biography":
//           return "bg-purple-200 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
//         case "self-help":
//           return "bg-pink-200 text-pink-800 dark:bg-pink-900 dark:text-pink-200";
//         case "poetry":
//           return "bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200";
//         case "graphic-novel":
//           return "bg-indigo-200 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200";
//         case "children":
//           return "bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
//         case "classic":
//           return "bg-gray-200 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
//         case "magical-realism":
//           return "bg-teal-200 text-teal-800 dark:bg-teal-900 dark:text-teal-200";
//         case "urban-fantasy":
//           return "bg-orange-200 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
//         case "crime":
//           return "bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200";
//         default:
//           return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
//       }
//     };

//     return (
//       <Link
//         href={redirectUrl}
//         className="flex flex-col rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-3 sm:p-5 transition-all hover:shadow-md dark:border-gray-800 dark:bg-white/[0.03] h-full"
//       >
//         {/* Cover Image */}
//         <div className="aspect-[2/3] w-full mb-3 sm:mb-4 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 relative">
//           <Image
//             src={novel.coverImage}
//             alt={novel.title}
//             className="object-cover"
//             fill
//           />
//         </div>

//         {/* Title Section */}
//         <div className="flex items-start justify-between min-h-[60px] sm:min-h-[72px]">
//           <div className="flex items-start">
//             <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-lg sm:rounded-xl dark:bg-gray-800 mt-1 flex-shrink-0">
//               {novel.isCollaborative ? (
//                 <GroupIcon className="text-gray-800 size-4 sm:size-5 dark:text-white/90" />
//               ) : (
//                 <BedSingle className="size-4 sm:size-5" />
//               )}
//             </div>
//             <div className="ml-2 sm:ml-3">
//               <h4 className="font-bold text-gray-800 text-sm sm:text-title-sm dark:text-white/90 line-clamp-2">
//                 {truncateText(novel.title, 8)}
//               </h4>
//               {novel.genre && (
//                 <span
//                   className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${getGenreColor(
//                     novel.genre[0]
//                   )}`}
//                 >
//                   {novel.genre[0]}
//                 </span>
//               )}
//             </div>
//           </div>
//           <Badge
//             color={novel.status === "in_review" ? "warning" : "default"}
//             className="flex-shrink-0 ml-2 text-xs sm:text-sm"
//           >
//             {novel.status.replace("_", " ")}
//           </Badge>
//         </div>

//         {/* Synopsis */}
//         <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-3 flex-grow">
//           {novel.synopsis || "No synopsis available"}
//         </p>

//         {/* Stats Grid */}
//         <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-1 sm:gap-2">
//           <div>
//             <span className="text-xs text-gray-500 dark:text-gray-400">
//               Chapters
//             </span>
//             <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white/90">
//               {novel.totalChapters || 0}
//             </p>
//           </div>
//           <div>
//             <span className="text-xs text-gray-500 dark:text-gray-400">
//               Words
//             </span>
//             <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white/90">
//               {novel.totalWords?.toLocaleString() || "0"}
//             </p>
//           </div>
//           <div>
//             <span className="text-xs text-gray-500 dark:text-gray-400">
//               Created
//             </span>
//             <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white/90">
//               <FormattedDate date={novel.createdAt} />
//             </p>
//           </div>
//           <div>
//             <span className="text-xs text-gray-500 dark:text-gray-400">
//               Updated
//             </span>
//             <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white/90">
//               <FormattedDate date={novel.updatedAt} />
//             </p>
//           </div>
//         </div>

//         {/* Collaborators */}
//         {novel.isCollaborative && novel.collaborators?.length > 0 && (
//           <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-800">
//             <div className="flex flex-wrap gap-1 mt-1">
//               {novel.collaborators.slice(0, 3).map((collab) => (
//                 <span
//                   key={collab}
//                   className="text-xs px-2 py-1 bg-gray-100 rounded-full dark:bg-gray-800"
//                 >
//                   {collab}
//                 </span>
//               ))}
//               {novel.collaborators.length > 3 && (
//                 <span className="text-xs px-2 py-1 bg-gray-100 rounded-full dark:bg-gray-800">
//                   +{novel.collaborators.length - 3}
//                 </span>
//               )}
//             </div>
//           </div>
//         )}
//       </Link>
//     );
//   }
// );

// export default NovelCard;
