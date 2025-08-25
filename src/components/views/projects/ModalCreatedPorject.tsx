// "use client";

// import FirestoreMethod from "@/src/config/firebase/service/novel";
// import { useCallback, useMemo, useState } from "react";
// import { toast } from "sonner";
// import Button from "../../ui/button/Button";
// import { PlusIcon } from "lucide-react";
// import { Modal } from "../../ui/modal";
// import Label from "../../form/Label";
// import Input from "../../form/input/InputField";
// import Select, { SelectOptions } from "../../form/Select";
// import { useModal } from "@/src/hooks/useModal";
// import useUserSession from "@/src/config/firebase/hooks/useUserSession";
// import Form from "../../form/Form";
// import { Country } from "@/src/types";
// import { GenreNovel, KEY_COUNTRY_CODE } from "@/src/types/novel";
// import MultiSelect from "../../form/MultiSelect";
// import Constant from "@/src/constants";

// interface CreateProjectModalProps {
//   countries: Country[];
// }

// const initialCountries = [
//   {
//     code: "ID",
//     label: "Indonesia",
//     flag: "🇮🇩",
//     languages: ["Indonesian"],
//   },
//   {
//     code: "EN",
//     label: "English",
//     flag: "🇺🇸",
//     languages: ["English"],
//   },
//   // {
//   //   code: "DE",
//   //   label: "Germany",
//   //   flag: "🇩🇪",
//   //   languages: ["German"],
//   // },
//   // {
//   //   code: "FR",
//   //   label: "France",
//   //   flag: "🇫🇷",
//   //   languages: ["French"],
//   // },
//   // {
//   //   code: "JP",
//   //   label: "Japan",
//   //   flag: "🇯🇵",
//   //   languages: ["Japanese"],
//   // },
//   // {
//   //   code: "IN",
//   //   label: "India",
//   //   flag: "🇮🇳",
//   //   languages: ["Hindi"],
//   // },
//   // {
//   //   code: "BR",
//   //   label: "Brazil",
//   //   flag: "🇧🇷",
//   //   languages: ["Portuguese"],
//   // },
//   // {
//   //   code: "RU",
//   //   label: "Russia",
//   //   flag: "🇷🇺",
//   //   languages: ["Russian"],
//   // },
//   // {
//   //   code: "CN",
//   //   label: "China",
//   //   flag: "🇨🇳",
//   //   languages: ["Chinese"],
//   // },
//   // {
//   //   code: "GB",
//   //   label: "United Kingdom",
//   //   flag: "🇬🇧",
//   //   languages: ["English"],
//   // },
// ];
// function mapCountriesToSelectOptions(countries: Country[]): SelectOptions[] {
//   const options: SelectOptions[] = [];

//   countries.forEach((country) => {
//     country.languages.forEach((lang) => {
//       options.push({
//         value: `${country.code}|${lang}`, // gunakan "|" agar mudah di-split nanti
//         label: `${country.flag} ${country.label} (${lang})`,
//       });
//     });
//   });

//   return options;
// }

// export default function CreateProjectModal() {
//   const { user } = useUserSession(null);
//   const { openModal, closeModal, isOpen } = useModal();

//   const [novelTitle, setNovelTitle] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
//   const [isCollaborative, setIsCollaborative] = useState(false);
//   const [selectedGenres, setSelectedGenres] = useState<GenreNovel[]>([]);
//   const [loading, setLoading] = useState(false);

//   const isTitleInvalid = !novelTitle || novelTitle.length > 40;

//   const titleHint = useMemo(() => {
//     if (!novelTitle) return "Novel title is required";
//     if (novelTitle.length > 40) return "The title has a max of 40 characters";
//     return "Let's create your own novel!";
//   }, [novelTitle]);

//   const handleSubmit = useCallback(
//     async (e: React.FormEvent) => {
//       e.preventDefault();
//       if (!selectedCountry || isTitleInvalid) {
//         toast.error(
//           !selectedCountry
//             ? "Please select a novel language"
//             : novelTitle.length > 40
//               ? "Title must be 40 characters max"
//               : "Novel title is required"
//         );
//         return;
//       }

//       setLoading(true);
//       console.log("selectContry", selectedCountry);
//       const [country, language] = selectedCountry.split("|");
//       try {
//         await FirestoreMethod.createNovel(
//           user?.auth?.uid || "",
//           novelTitle,
//           selectedGenres,
//           country.toLowerCase() as KEY_COUNTRY_CODE,
//           language.toLowerCase(),
//           null,
//           isCollaborative
//         );
//         toast.success(`Novel created successfully!`);
//         resetForm();
//         closeModal();
//       } catch (error: any) {
//         toast.error("Failed to create novel: " + error.message);
//       } finally {
//         setLoading(false);
//       }
//     },
//     [
//       user,
//       novelTitle,
//       selectedCountry,
//       isCollaborative,
//       isTitleInvalid,
//       closeModal,
//       selectedGenres,
//     ]
//   );
//   const handleSelectedGenres = useCallback((selected: GenreNovel[]) => {
//     setSelectedGenres(selected);
//   }, []);
//   const resetForm = () => {
//     setNovelTitle("");
//     setSelectedCountry(null);
//     setIsCollaborative(false);
//   };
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
//         <Form
//           onSubmit={handleSubmit}
//           className="flex flex-col px-2 overflow-y-auto custom-scrollbar"
//         >
//           <header>
//             <h5 className="mb-2 font-semibold text-gray-800 modal-title text-theme-xl dark:text-white/90 lg:text-2xl">
//               Create new project
//             </h5>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Plan your next big moment: schedule or edit an event to stay on
//               track
//             </p>
//           </header>

//           <section className="mt-8">
//             <Label>Novel Title</Label>
//             <Input
//               type="text"
//               placeholder="Enter your novel title"
//               error={isTitleInvalid}
//               hint={titleHint}
//               onChange={(e) => setNovelTitle(e.target.value)}
//             />
//           </section>

//           <section className="mt-8">
//             <Label>
//               Select Language
//               <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
//                 Language is required and cannot be changed later.
//               </span>
//             </Label>
//             <Select
//               options={mapCountriesToSelectOptions(initialCountries)}
//               // value={selectedCountry}
//               onChange={(val: string) => setSelectedCountry(val)}
//             />
//           </section>

//           <section className="mt-4">
//             <div>
//               <MultiSelect
//                 label="Select Genre"
//                 options={Constant.NOVEL_GENRES}
//                 onChange={(selected) =>
//                   handleSelectedGenres(selected as GenreNovel[])
//                 }
//               />
//             </div>
//           </section>

//           <footer className="flex items-center gap-3 mt-6 modal-footer sm:justify-end">
//             <Button
//               onClick={closeModal}
//               type="button"
//               disabled={loading}
//               variant="outline"
//             >
//               Close
//             </Button>
//             <Button type="submit" isLoading={loading} disabled={isTitleInvalid}>
//               Create
//             </Button>
//           </footer>
//         </Form>
//       </Modal>
//     </>
//   );
// }
