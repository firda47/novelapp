// "use client";
// import { useModal } from "@/src/hooks/useModal";
// import { Modal } from "../../ui/modal";
// import Button from "../../ui/button/Button";
// import { PlusIcon } from "@/src/icons";
// import Form from "../../form/Form";

// export default function CreateTeamsModal() {
//   const { isOpen, openModal, closeModal } = useModal();
//   return (
//     <>
//       <Button
//         size="sm"
//         onClick={openModal}
//         className="shrink-0"
//         startIcon={<PlusIcon />}
//       >
//         Create a new project
//       </Button>
//       <Modal
//         isOpen={isOpen}
//         onClose={closeModal}
//         className="max-w-[700px] p-6 lg:p-10"
//       >
//         <div className="px-2 pr-14">
//           <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
//             Create Team
//           </h4>
//           <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
//             create your own team and manage controlls to get your work done and
//             achive your goals
//           </p>
//         </div>
//         <Form
//           className="flex flex-col px-2 overflow-y-auto custom-scrollbar"
//           onSubmit={() => {}}
//         >
//           <></>
//         </Form>
//       </Modal>
//     </>
//   );
// }
// // export default function CreateTeamModal({
// //   isOpen,
// //   onClose,
// //   userId,
// // }: CreateTeamModalProps) {
// //   const [novels, setNovels] = useState<Novel[]>([]);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const {
// //     control,
// //     handleSubmit,
// //     formState: { errors },
// //     reset,
// //   } = useForm<FormData>({
// //     defaultValues: {
// //       teamName: "",
// //       selectedNovels: [],
// //     },
// //   });

// //   // Fetch novels saat modal dibuka
// //   useEffect(() => {
// //     if (isOpen) {
// //       fetchUserNovels(userId).then((data) => {
// //         setNovels(data);
// //       });
// //     }
// //   }, [isOpen, userId]);

// //   const novelOptions = novels.map((novel) => ({
// //     value: novel.id,
// //     label: novel.title,
// //   }));

// //   const onSubmit = async (data: FormData) => {
// //     setIsLoading(true);
// //     try {
// //       await createTeam(userId, data.teamName, data.selectedNovels);
// //       toast.success("Team created successfully!");
// //       reset();
// //       onClose();
// //     } catch (error) {
// //       console.error("Error creating team:", error);
// //       toast.error("Failed to create team. Please try again.");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <Modal
// //       isOpen={isOpen}
// //       onClose={onClose}
// //       className="max-w-[700px] p-6 lg:p-10"
// //     >
// //       <div className="px-2 pr-4 sm:pr-14">
// //         <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
// //           Create Team
// //         </h4>
// //         <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
// //           Create your own team and manage controls to get your work done and
// //           achieve your goals.
// //         </p>
// //       </div>

// //       <form
// //         onSubmit={handleSubmit(onSubmit)}
// //         className="flex flex-col px-2 overflow-y-auto custom-scrollbar max-h-[60vh] sm:max-h-[70vh]"
// //       >
// //         {/* Team Name Input */}
// //         <div className="mb-4">
// //           <label
// //             htmlFor="teamName"
// //             className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
// //           >
// //             Team Name
// //           </label>
// //           <Controller
// //             name="teamName"
// //             control={control}
// //             rules={{ required: "Team name is required" }}
// //             render={({ field }) => (
// //               <Input
// //                 {...field}
// //                 id="teamName"
// //                 placeholder="Enter team name"
// //                 className="w-full dark:bg-dark-900"
// //               />
// //             )}
// //           />
// //           {errors.teamName && (
// //             <p className="mt-1 text-sm text-red-500">
// //               {errors.teamName.message}
// //             </p>
// //           )}
// //         </div>

// //         {/* Novels Select */}
// //         <div className="mb-6">
// //           <label
// //             htmlFor="selectedNovels"
// //             className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
// //           >
// //             Projects (Optional)
// //           </label>
// //           <Controller
// //             name="selectedNovels"
// //             control={control}
// //             render={({ field }) => (
// //               <Select
// //                 options={novelOptions}
// //                 placeholder="Select projects"
// //                 value={novelOptions.filter((option) =>
// //                   field.value.includes(option.value)
// //                 )}
// //                 onChange={(selected) =>
// //                   field.onChange(
// //                     selected ? selected.map((opt) => opt.value) : []
// //                   )
// //                 }
// //                 isMulti
// //                 className="dark:bg-dark-900"
// //               />
// //             )}
// //           />
// //           <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //             Select one or more projects to associate with this team.
// //           </p>
// //         </div>

// //         {/* Buttons */}
// //         <div className="flex justify-end gap-3">
// //           <Button
// //             type="button"
// //             variant="outline"
// //             onClick={onClose}
// //             disabled={isLoading}
// //             className="dark:border-gray-700 dark:text-gray-300"
// //           >
// //             Cancel
// //           </Button>
// //           <Button
// //             type="submit"
// //             disabled={isLoading}
// //             className="bg-blue-600 hover:bg-blue-700 text-white"
// //           >
// //             {isLoading ? "Creating..." : "Create Team"}
// //           </Button>
// //         </div>
// //       </form>
// //     </Modal>
// //   );
// // }
