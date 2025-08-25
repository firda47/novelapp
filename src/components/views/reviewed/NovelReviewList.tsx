// import { Novel } from "@/src/types/novel";
// import { EmptyNovelsInReview } from "./EmptyComponent";
// import ComponentCard from "../../common/ComponentCard";
// import NovelCardWrapper from "./NovelCardWrapper";

// interface NovelReviewListProps {
//   novel: Novel[];
//   isAdminView?: boolean;
//   pageTitle?: string; // Menambahkan prop untuk judul halaman
//   pageDescription?: string; // Menambahkan prop untuk deskripsi halaman
// }

// const NovelReviewList: React.FC<NovelReviewListProps> = ({
//   novel,
//   isAdminView = false,
//   pageTitle = "Novels in Review",
//   pageDescription = " These novels are currently under review by our editorial team. Please  check the details and provide feedback if needed.",
// }) => {
//   return novel.length === 0 ? (
//     <EmptyNovelsInReview />
//   ) : (
//     <>
//       <ComponentCard
//         title={pageTitle}
//         className="mx-auto w-full max-w-[630px] text-center mb-8"
//       >
//         <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
//           {pageDescription}
//         </p>
//       </ComponentCard>
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//         <NovelCardWrapper
//           payload={novel}
//           isAdminView={isAdminView}
//           pageTitle={pageTitle}
//         />
//       </div>
//     </>
//   );
// };

// export default NovelReviewList;
