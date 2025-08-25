// "use client";
// import { useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import { GenrePayloadFirestoreMobile, Novel } from "@/src/types/novel";
// import PageBreadcrumb from "../../common/PageBreadCrumb";
// import { BookOpenCheck, ChevronLeftIcon } from "lucide-react";
// import { capitalizeFirst } from "@/src/utils/text";
// import Button from "../../ui/button/Button";
// import Badge from "../../ui/badge/Badge";
// import Link from "next/link";
// import UploadNovelForm from "./AdminUploadedFrom";
// import ResponsiveImage from "../../ui/images/ResponsiveImage";

// // TODO

// const NovelUploadedPublishPage = ({
//   novel,
//   genres,
// }: {
//   novel: Novel;
//   genres: GenrePayloadFirestoreMobile[];
// }) => {
//   const router = useRouter();
//   const [isUploaded, setIsUploaded] = useState<boolean>(novel.isPublishedToApp);

//   const memoizeStatus = useMemo(() => {
//     return isUploaded ? "success" : "warning";
//   }, []);
//   return (
//     <div className="container mx-auto px-4 py-6">
//       <PageBreadcrumb pageTitle="Novel Review" />
//       <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
//         {/* Header Section */}
//         <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//               {novel.title}
//             </h1>
//             <div className="mt-2 flex items-center gap-3">
//               <Badge variant="light" color={memoizeStatus}>
//                 {isUploaded
//                   ? "Published"
//                   : capitalizeFirst(
//                       novel.submissionStatus
//                         ? novel.submissionStatus.replace("_", " ")
//                         : "needs review"
//                     )}
//               </Badge>
//               <span className="text-sm text-gray-500">
//                 Submitted by: {novel.penName}
//               </span>
//             </div>
//           </div>

//           <div className="flex gap-2">
//             <Button
//               variant="outline"
//               onClick={() => router.push("/dashboard/reviews")}
//               startIcon={<ChevronLeftIcon />}
//             >
//               Back
//             </Button>
//           </div>
//         </div>
//         <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
//           {/* Cover Image */}
//           <div className="md:col-span-1">
//             <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
//               <ResponsiveImage
//                 url={novel.coverImage || "/placeholder-cover.jpg"}
//               />
//             </div>

//             <div className="mt-4 space-y-3">
//               <div className="flex justify-between">
//                 <span className="text-sm font-medium text-gray-500">Genre</span>
//                 <span className="text-sm text-gray-900 dark:text-white">
//                   {novel.genre
//                     ? capitalizeFirst(novel.genre[0])
//                     : "Not specified"}
//                   + {novel.genre && novel.genre?.length - 1} + more
//                 </span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-sm font-medium text-gray-500">
//                   Language
//                 </span>
//                 <span className="text-sm text-gray-900 dark:text-white">
//                   {novel.language}
//                 </span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-sm font-medium text-gray-500">
//                   Chapters
//                 </span>
//                 <span className="text-sm text-gray-900 dark:text-white">
//                   {novel.totalChapters}
//                 </span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-sm font-medium text-gray-500">Words</span>
//                 <span className="text-sm text-gray-900 dark:text-white">
//                   {novel.totalWords.toLocaleString()}
//                 </span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-sm font-medium text-gray-500">
//                   Collaborative
//                 </span>
//                 <span className="text-sm text-gray-900 dark:text-white">
//                   {novel.isCollaborative ? "Yes" : "No"}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="md:col-span-2 space-y-6">
//             {/* Synopsis */}
//             <div>
//               <div className="flex flex-row items-center justify-between mb-4 not-lg:mb-2">
//                 <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
//                   Synopsis
//                 </h2>
//                 <Link
//                   href={
//                     "/dashboard/novels/admin/reviews/read-chapters/" + novel.id
//                   }
//                   className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800"
//                 >
//                   <BookOpenCheck className="text-gray-800 size-6 dark:text-white/90" />
//                 </Link>
//               </div>
//               <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
//                 <p className="text-gray-700 dark:text-gray-300">
//                   {novel.synopsis}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <UploadNovelForm
//           novel={novel}
//           genres={genres}
//           onUploaded={() => setIsUploaded(true)}
//         />
//       </div>
//     </div>
//   );
// };

// export default NovelUploadedPublishPage;
