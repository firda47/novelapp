// import Link from "next/link";
// import Image from "next/image";

// import { Button } from "@/components/ui/button";
// import { Novel } from "@/src/types/novel";
// import Badge from "../../ui/badge/Badge";
// import { BookOpen, FileText } from "lucide-react";
// import { EditIcon, EyeCloseIcon } from "@/src/icons";

// interface PublishedNovelCardProps {
//   novel: Novel;
//   variant: "published" | "draft" | "archived";
// }

// export default function NovelPublishedCard({
//   novel,
//   variant,
// }: PublishedNovelCardProps) {
//   const coverImage = novel.coverImage || "/images/default-novel-cover.jpg";

//   return (
//     <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
//       {/* Cover Image */}
//       <div className="aspect-[3/4] overflow-hidden bg-gray-200 dark:bg-gray-700">
//         <Image
//           src={coverImage}
//           alt={`Cover for ${novel.title}`}
//           width={300}
//           height={400}
//           className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//         />
//       </div>

//       {/* Status Badge */}
//       <div className="absolute right-2 top-2">
//         <Badge
//           color={
//             variant === "published"
//               ? "success"
//               : variant === "draft"
//               ? "warning"
//               : "dark"
//           }
//         >
//           {variant === "published"
//             ? "Published"
//             : variant === "draft"
//             ? "Draft"
//             : "Archived"}
//         </Badge>
//       </div>

//       {/* Card Content */}
//       <div className="flex flex-1 flex-col p-4">
//         <h3 className="mb-2 text-lg font-semibold text-gray-900 line-clamp-2 dark:text-gray-100">
//           {novel.title}
//         </h3>

//         <p className="mb-4 text-sm text-gray-500 line-clamp-3 dark:text-gray-400">
//           {novel.synopsis || "No synopsis available"}
//         </p>

//         <div className="mt-auto">
//           {/* Stats */}
//           <div className="mb-4 flex items-center justify-between text-sm">
//             <span className="flex items-center text-gray-600 dark:text-gray-300">
//               <BookOpen className="mr-1 h-4 w-4" />
//               {novel.totalChapters} chapters
//             </span>
//             <span className="flex items-center text-gray-600 dark:text-gray-300">
//               <FileText className="mr-1 h-4 w-4" />
//               {novel.totalWords.toLocaleString()} words
//             </span>
//           </div>

//           {/* Publication Date */}
//           {novel.publicationDate && (
//             <div className="mb-4 text-xs text-gray-500 dark:text-gray-400">
//               Published on{" "}
//               {new Date(novel.publicationDate).toLocaleDateString()}
//             </div>
//           )}

//           {/* Action Buttons */}
//           <div className="flex space-x-2">
//             <Button asChild variant="outline" size="sm" className="w-full">
//               <Link href={`/novels/${novel.id}/read`}>
//                 <EyeCloseIcon className="mr-2 h-4 w-4" />
//                 Read
//               </Link>
//             </Button>
//             <Button asChild size="sm" className="w-full">
//               <Link href={`/dashboard/novels/${novel.id}`}>
//                 <EditIcon className="mr-2 h-4 w-4" />
//                 Manage
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
