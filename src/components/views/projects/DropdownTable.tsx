// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { ArchiveIcon, DeleteIcon, EditIcon, Send } from "lucide-react";
// import { Dropdown } from "../../ui/dropdown/Dropdown";
// import { DropdownItem } from "../../ui/dropdown/DropdownItem";
// import { toast } from "sonner";
// import { MoreDotIcon } from "@/src/icons";
// import FirestoreMethod from "@/src/config/firebase/service/novel";
// // Sesuaikan dengan icon kamu

// type MenuItemType = "edit" | "archive" | "delete" | "submit" | "unarchive";

// interface MenuItem {
//   label: string;
//   icon: React.ReactNode;
//   type: MenuItemType;
// }
// const menuItems: MenuItem[] = [
//   {
//     label: "Edit Novel",
//     icon: (
//       <EditIcon className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "edit",
//   },
//   {
//     label: "Archive Novel",
//     icon: (
//       <ArchiveIcon className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "archive",
//   },
//   {
//     label: "Submit",
//     icon: (
//       <Send className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "submit",
//   },
//   {
//     label: "Delete Novel",
//     icon: (
//       <DeleteIcon className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "delete",
//   },
// ];
// const achivedItems: MenuItem[] = [
//   {
//     label: "Unarchive Novel",
//     icon: (
//       <ArchiveIcon className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "unarchive",
//   },

//   {
//     label: "Delete Novel",
//     icon: (
//       <DeleteIcon className="`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200" />
//     ),
//     type: "delete",
//   },
// ];
// export default function NovelDropdown({
//   novelId,
//   view,
// }: {
//   novelId: string;
//   view: "archived" | "active" | "unknown";
// }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const router = useRouter();
//   const renderingItems = view === "archived" ? achivedItems : menuItems;
//   const toggleDropdown = () => setIsOpen((prev) => !prev);
//   const closeDropdown = () => setIsOpen(false);

//   const handleMenuClick = async (type: MenuItemType) => {
//     closeDropdown();

//     switch (type) {
//       case "edit":
//         const path = `/work-space/novel/${novelId}/chapter/first/edit`;
//         router.push(path);
//         break;
//       case "archive":
//         await FirestoreMethod.archiveNovel(novelId, "self");
//         break;
//       case "unarchive":
//         await FirestoreMethod.updateNovelStatus(novelId, "active");
//         break;

//       case "delete":
//         await FirestoreMethod.deleteNovel(novelId, "self");
//         break;
//       case "submit":
//         router.push(`/dashboard/novels/submit/${novelId}`);
//         break;
//       default:
//         toast.error("Unkwon action");
//         break;
//     }
//   };

//   return (
//     <div className="relative">
//       <Button
//         size="sm"
//         variant="outline"
//         onClick={toggleDropdown}
//         className="flex items-center gap-1"
//       >
//         <MoreDotIcon />
//       </Button>

//       <Dropdown
//         isOpen={isOpen}
//         onClose={closeDropdown}
//         className="absolute top-0 right-32 mt-2 w-[200px] flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark z-10"
//       >
//         {renderingItems.map((item) => (
//           <DropdownItem
//             key={item.type}
//             onItemClick={() => handleMenuClick(item.type)}
//             className="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
//           >
//             {item.icon}
//             {item.label}
//           </DropdownItem>
//         ))}
//       </Dropdown>
//     </div>
//   );
// }
