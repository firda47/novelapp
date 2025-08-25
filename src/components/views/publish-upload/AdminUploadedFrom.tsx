// import useUserSession from "@/src/config/firebase/hooks/useUserSession";
// import { useCallback, useState } from "react";
// import ComponentCard from "../../common/ComponentCard";
// import Input from "../../form/input/InputField";
// import Label from "../../form/Label";
// import Select from "../../form/Select";
// import MultiSelect from "../../form/MultiSelect";
// import Button from "../../ui/button/Button";
// import { Send } from "lucide-react";
// import { toast } from "sonner";
// import { GenrePayloadFirestoreMobile, Novel } from "@/src/types/novel";
// import Alert from "../../ui/alert/Alert";
// import Span from "../../atoms/Span";
// import CoinInput from "../../form/input/CoinInput";
// import ErrorComponent, { CustomError } from "../../atoms/ErrorComponent";
// import Form from "../../form/Form";

// interface AdminUploadedFromProps {
//   novel: Novel;
//   genres: GenrePayloadFirestoreMobile[];
//   onUploaded: () => void;
// }

// interface Genre {
//   value: string;
//   text: string;
//   selected: boolean;
// }

// interface FormData {
//   audio_synopsis: string;
//   blur_hash_cover: string;
//   gender_target: string;
//   rate_age: number;
//   selectedGenres: string[];
//   chapter_coins: Record<number, number>;
// }

// const AdminUploadedFrom: React.FC<AdminUploadedFromProps> = ({
//   novel,
//   genres,
//   onUploaded,
// }) => {
//   const { user } = useUserSession(null);
//   const [formData, setFormData] = useState<FormData>({
//     audio_synopsis: "",
//     blur_hash_cover: "",
//     gender_target: "Female",
//     rate_age: 15,
//     selectedGenres: [],
//     chapter_coins: {},
//   });
//   const [uploading, setUploading] = useState(false);
//   const [error, setError] = useState<CustomError | null>(null);
//   const [isUploaded, setUploaded] = useState<boolean>(novel.isPublishedToApp);
//   const handleChange = useCallback(
//     (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//       const { name, value } = e.target;
//       setFormData((prev) => ({
//         ...prev,
//         [name]: name === "rate_age" ? parseInt(value) : value,
//       }));
//     },
//     []
//   );
//   const handleChapterCoinsChange = useCallback(
//     (chapter_coins: Record<number, number>) => {
//       setFormData((prev) => ({
//         ...prev,
//         chapter_coins,
//       }));
//     },
//     []
//   );

//   const handleGenreChange = useCallback((selectedGenres: string[]) => {
//     setFormData((prev) => ({ ...prev, selectedGenres }));
//   }, []);

//   const handleSubmit = useCallback(async () => {
//     if (isUploaded) {
//       toast.error("Novel already uploaded to app");
//       return;
//     }
//     if (!user?.auth) {
//       setError({
//         message: "User not authenticated",
//         details: "Please sign in to upload your novel.",
//       });
//       return;
//     }
//     if (formData.selectedGenres.length === 0) {
//       toast.error("Please select at least one genre.");
//       return;
//       // throw new Error("Please select at least one genre.");
//     }
//     setUploading(true);

//     try {
//       console.log("FORM DATA", formData);
//       const idToken = await user.auth.getIdToken();
//       const response = await fetch("/api/v1/novels/upload-novel", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${idToken}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           novelId: novel.id,
//           ...formData,
//         }),
//       });
//       const result = await response.json();
//       if (response.status === 200) {
//         onUploaded();
//         toast.success("Novel uploaded successfully!");
//         setUploaded(true);
//       } else if (response.status === 400) {
//         setError({
//           message: "Invalid request body",
//           details: result.details,
//         });
//       }
//     } catch (err: any) {
//       setError({
//         message: "ERROR",
//         details: err.message ?? "unexpected error",
//       });
//     } finally {
//       setUploading(false);
//     }
//   }, [formData, novel, user]);

//   if (error) {
//     return (
//       <ErrorComponent
//         title="Ooops"
//         error={error}
//         onRetry={() => setError(null)}
//       />
//     );
//   }
//   console.log("genres", genres);
//   return (
//     <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-colors dark:border-gray-800 dark:bg-gray-900">
//       <Form onSubmit={handleSubmit}>
//         <div className="flex flex-col gap-4 mb-6">
//           <Alert
//             title="Attention Required"
//             message="Please ensure that the information you enter is accurate, as it will be directly submitted to the application."
//             variant="warning"
//           />
//           <ComponentCard
//             title="Upload Novel"
//             desc="Lengkapi informasi tambahan untuk mengupload novel ke Firebase baru."
//             className="bg-gray-50 dark:bg-gray-800"
//           >
//             <div className="space-y-4">
//               <div>
//                 <Label>
//                   Coin Settings for {novel.totalChapters} Chapters{" "}
//                   <Span level={3}>Default coin value: 0</Span>
//                 </Label>

//                 {/* <CoinInput
//                   totalChapters={novel.totalChapters}
//                   onChange={handleChapterCoinsChange}
//                   defaultCoinValue={0}
//                   className="mt-4"
//                   minCoinPerChapter={0}
//                   disabled={isUploaded || uploading}
//                 /> */}
//               </div>
//             </div>
//           </ComponentCard>
//         </div>

//         <Button
//           size="full"
//           // onClick={handleSubmit}
//           type="submit"
//           startIcon={<Send className="h-4 w-4" />}
//           isLoading={uploading}
//           disabled={isUploaded || uploading}
//           className="bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500 dark:bg-blue-700 dark:hover:bg-blue-800 dark:focus-visible:ring-blue-600"
//         >
//           Upload Novel
//         </Button>
//       </Form>
//     </div>
//   );
// };
// export default AdminUploadedFrom;
