// "use client";

// import { memo, useCallback, useEffect, useState } from "react";
// import {
//   Table as TableComponent,
//   TableBody as TableBodyComponent,
//   TableCell as TableCellComponent,
//   TableHeader as TableHeaderComponent,
//   TableRow as TableRowComponent,
//   TableHeaderProps,
//   TableBodyProps,
//   TableRowProps,
//   TableCellProps,
//   TableProps,
// } from "../../ui/table";

// import Image from "next/image";
// import Constant from "@/src/constants";
// import { Novel, NovelConverter } from "@/src/types/novel";
// // import ImageFallback from "../../atoms/ImageFallback";
// import { DropdownItem } from "../../ui/dropdown/DropdownItem";
// import { Dropdown } from "../../ui/dropdown/Dropdown";
// import Button from "../../ui/button/Button";
// import Checkbox from "../../form/input/Checkbox";
// import { ArchiveIcon } from "lucide-react";
// import RelativeTimes from "./RelativeTime";
// import FirestoreMethod, {
//   listenToNovels,
// } from "@/src/config/firebase/service/novel";
// import NovelDropdown from "./DropdownTable";
// import { useNovelCount } from "@/src/context/NovelCount";
// import { TrashBinIcon } from "@/src/icons";
// import { Separator } from "@/components/ui/separator";
// import { toast } from "sonner";

// interface TableProjectProps {
//   initialData: Novel[];
//   className?: string;
//   isTeamsProjects?: boolean;
//   userId: string;
//   view: "my-project" | "archive-prorject" | "teams-project";
// }

// const TableProject = memo(
//   ({
//     initialData,
//     className = "",
//     isTeamsProjects = false,
//     userId,
//     view,
//   }: TableProjectProps) => {
//     const { setNovelCount } = useNovelCount();
//     const [novels, setNovels] = useState<Novel[]>(initialData);
//     const [selectedNovels, setSelectedNovels] = useState<string[]>([]);
//     const [isHeaderDropdownOpen, setIsHeaderDropdownOpen] = useState(false);
//     const isSelfView = view === "teams-project" ? userId : "self";
//     const listenSnapshot =
//       view === "archive-prorject"
//         ? "archived"
//         : view === "my-project"
//         ? "active"
//         : "unknown";
//     // Handler untuk checkbox per baris
//     const toggleNovelSelection = (novelId: string) => {
//       setSelectedNovels((prev) =>
//         prev.includes(novelId)
//           ? prev.filter((id) => id !== novelId)
//           : [...prev, novelId]
//       );
//     };
//     const updatedNovelsStatus = useCallback(
//       async (status: "deleted" | "archived") => {
//         if (status === "deleted") {
//           await FirestoreMethod.deleteNovels(selectedNovels, isSelfView);
//         } else if (status === "archived") {
//           await FirestoreMethod.archiveNovels(selectedNovels, isSelfView);
//         } else {
//           toast.error("unknown oprator");
//         }
//         setSelectedNovels([]);
//       },
//       [selectedNovels]
//     );
//     // Handler untuk checkbox header (select all)
//     const toggleAllNovels = () => {
//       if (selectedNovels.length === novels.length) {
//         setSelectedNovels([]);
//       } else {
//         setSelectedNovels(novels.map((novel) => novel.id));
//       }
//     };

//     // Handler untuk dropdown header
//     const toggleHeaderDropdown = () => {
//       // e.stopPropagation();
//       setIsHeaderDropdownOpen((prev) => !prev);
//     };

//     const closeHeaderDropdown = () => {
//       setIsHeaderDropdownOpen(false);
//     };

//     useEffect(() => {
//       // Set initial novels to avoid flash of empty state
//       setNovels(initialData);
//       if (listenSnapshot === "unknown") return;
//       // Set up real-time listener
//       const unsubscribe = listenToNovels(
//         { userId, status: listenSnapshot },
//         async (novelsJson) => {
//           const updatedNovels = await Promise.all(
//             novelsJson.map((json) => NovelConverter.fromJson(json))
//           );
//           setNovelCount(updatedNovels.length);
//           setNovels(updatedNovels);
//         }
//       );

//       return () => unsubscribe();
//     }, [initialData, userId]);

//     return (
//       <div
//         className={`relative rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] ${className}`}
//       >
//         <div className="hidden md:block w-full overflow-x-auto">
//           <Table className="flex-1 h-full min-w-full divide-y divide-gray-200 dark:divide-white/[0.05]">
//             {/* Table Header */}
//             <TableHeader className="h-full border-b border-gray-100 dark:border-white/[0.05] bg-gray-50 dark:bg-white/[0.03]">
//               <TableRow className="hover:bg-gray-50 dark:hover:bg-white/[0.03] ">
//                 <TableCell isHeader>
//                   <Checkbox
//                     checked={
//                       selectedNovels.length === novels.length &&
//                       novels.length > 0
//                     }
//                     onChange={toggleAllNovels}
//                   />
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   Title
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   {!isTeamsProjects ? "Genre" : "Collaborators"}
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   Language
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   Chapter
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   Word
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                   Updated At
//                 </TableCell>
//                 <TableCell
//                   isHeader
//                   className="flex-1 h-full px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 w-[100px]"
//                 >
//                   <div className="relative">
//                     <Button
//                       size="sm"
//                       variant="outline"
//                       onClick={toggleHeaderDropdown}
//                       className="flex items-center gap-1"
//                     >
//                       Actions
//                       <svg
//                         className={`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200 ${
//                           isHeaderDropdownOpen ? "rotate-180" : ""
//                         }`}
//                         width="18"
//                         height="20"
//                         viewBox="0 0 18 20"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path
//                           d="M4.3125 8.65625L9 13.3437L13.6875 8.65625"
//                           stroke="currentColor"
//                           strokeWidth="1.5"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         />
//                       </svg>
//                     </Button>
//                     <Dropdown
//                       isOpen={isHeaderDropdownOpen}
//                       onClose={closeHeaderDropdown}
//                       className="absolute right-0 mt-2 w-[200px] flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark z-10"
//                     >
//                       <DropdownItem
//                         onItemClick={() => {
//                           setSelectedNovels(novels.map((novel) => novel.id));
//                           closeHeaderDropdown();
//                         }}
//                         className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
//                       >
//                         Select All
//                       </DropdownItem>
//                       <DropdownItem
//                         onItemClick={() => {
//                           setSelectedNovels([]);
//                           closeHeaderDropdown();
//                         }}
//                         className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
//                       >
//                         Deselect All
//                       </DropdownItem>

//                       {selectedNovels.length > 0 && (
//                         <>
//                           <Separator className="my-2" />
//                           <DropdownItem
//                             onItemClick={closeHeaderDropdown}
//                             onClick={() => updatedNovelsStatus("deleted")}
//                             // className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
//                             className={`flex items-center gap-3 px-3 py-2 font-medium rounded-lg ${Constant.dangerVariant}`}
//                           >
//                             <TrashBinIcon />
//                             <span>Delete</span>
//                           </DropdownItem>
//                           <DropdownItem
//                             onItemClick={closeHeaderDropdown}
//                             onClick={() => updatedNovelsStatus("archived")}
//                             className={`flex items-center gap-3 px-3 py-2 font-medium rounded-lg ${Constant.warningVariant}`}
//                           >
//                             <ArchiveIcon />
//                             <span>Archive</span>
//                           </DropdownItem>
//                         </>
//                       )}
//                     </Dropdown>
//                   </div>
//                 </TableCell>
//               </TableRow>
//             </TableHeader>

//             {/* Table Body */}
//             <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05] overflow-y-auto">
//               {novels.map((novel) => (
//                 <TableRow key={novel.id}>
//                   <TableCell className="px-5 py-3 w-[50px]">
//                     <Checkbox
//                       checked={selectedNovels.includes(novel.id)}
//                       onChange={() => toggleNovelSelection(novel.id)}
//                     />
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     <div className="flex items-center gap-3">{novel.title}</div>
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     <div className="flex -space-x-2">
//                       {isTeamsProjects ? (
//                         [
//                           Constant.fallbackImage,
//                           Constant.fallbackImage,
//                           Constant.fallbackImage,
//                         ]
//                           .slice(0, novel.isCollaborative ? 3 : 1)
//                           .map((teamImage, index) => (
//                             <div
//                               key={index}
//                               className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
//                             >
//                               <Image
//                                 width={24}
//                                 height={24}
//                                 src={teamImage}
//                                 alt={`Team member ${index + 1}`}
//                                 className="w-full"
//                               />
//                             </div>
//                           ))
//                       ) : (
//                         <span>{novel.status}</span>
//                       )}
//                     </div>
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     {novel.language ?? ""}
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     {novel.totalChapters ?? 0}
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     {novel.totalWords ?? 0} Words
//                   </TableCell>
//                   <TableCell className="px-5 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
//                     <RelativeTimes date={novel.createdAt} />
//                   </TableCell>
//                   <TableCell className="relative px-5 py-3 w-[100px]">
//                     <NovelDropdown novelId={novel.id} view={listenSnapshot} />
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       </div>
//     );
//   }
// );

// const Table: React.FC<TableProps> = ({ children, className }) => {
//   return (
//     <TableComponent
//       className={`min-w-full divide-y divide-gray-200 dark:divide-white/[0.05] ${className}`}
//     >
//       {children}
//     </TableComponent>
//   );
// };

// const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
//   return (
//     <TableHeaderComponent
//       className={`bg-gray-50 dark:bg-white/[0.03] ${className}`}
//     >
//       {children}
//     </TableHeaderComponent>
//   );
// };

// const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
//   return (
//     <TableBodyComponent
//       className={`divide-y divide-gray-200 dark:divide-white/[0.05] ${className}`}
//     >
//       {children}
//     </TableBodyComponent>
//   );
// };

// const TableRow: React.FC<TableRowProps> = ({ children, className }) => {
//   return (
//     <TableRowComponent
//       className={`hover:bg-gray-50 dark:hover:bg-white/[0.03] ${className}`}
//     >
//       {children}
//     </TableRowComponent>
//   );
// };

// const TableCell: React.FC<TableCellProps> = ({
//   children,
//   isHeader = false,
//   className,
// }) => {
//   const CellTag = isHeader ? "th" : "td";
//   return (
//     <TableCellComponent
//       className={`
//         px-4 py-3 text-left text-sm font-medium whitespace-nowrap
//         ${
//           isHeader
//             ? "text-gray-500 dark:text-gray-400"
//             : "text-gray-700 dark:text-gray-300"
//         }
//         ${className}
//       `}
//     >
//       {children}
//     </TableCellComponent>
//   );
// };

// export default TableProject;
