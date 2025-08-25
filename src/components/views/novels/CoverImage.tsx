import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import ResponsiveImage from "../../ui/images/ResponsiveImage";
import { useModal } from "@/src/hooks/useModal";
import { SessionProps } from "@/src/types";
import { uploadImageToSupabase } from "@/src/hooks/useUploadImage";

type NovelCoverImageProps = SessionProps & {
  url: string | null;
  novelId: string;
  onImageUploaded?: (url: string) => void;
  inReview?: boolean;
  isSupabaseAction: boolean;
};

export default function NovelCoverImage({
  url,
  novelId,

  onImageUploaded,
  session,
  isSupabaseAction,
  inReview = false,
}: NovelCoverImageProps) {
  const { isOpen, openModal, closeModal } = useModal();
  const [imageUrl, setImageUrl] = useState<string | null>(url);
  const [currentFilePath, setCurrentFilePath] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const uploadWithProgress = useCallback(
    async (file: File, formData: FormData) => {
      return new Promise<{ url?: string; path?: string; error?: string }>(
        (resolve, reject) => {
          setIsUploading(true);
          setUploadProgress(0);

          const xhr = new XMLHttpRequest();
          xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
              const progress = (event.loaded / event.total) * 100;
              setUploadProgress(progress);
            }
          };
          xhr.onload = () => {
            if (xhr.status === 200) {
              const response = JSON.parse(xhr.responseText);
              resolve({ url: response.url, path: response.path });
            } else {
              const response = JSON.parse(xhr.responseText);
              resolve({ error: response.error || "Failed to upload image" });
            }
          };
          xhr.onerror = () => {
            resolve({ error: "Failed to upload image" });
          };
          xhr.open("POST", "/api/storages/upload", true);
          xhr.setRequestHeader(
            "Authorization",
            `Bearer ${session?.accessToken}`
          );
          xhr.send(formData);
        }
      );
    },
    [session?.accessToken]
  );

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0 || !session?.accessToken) return;
      setIsUploading(true);
      setUploadProgress(0);

      try {
        if (isSupabaseAction) {
          const result = await uploadImageToSupabase({
            file: acceptedFiles[0],
            ref_id: Number(novelId),
            onProgress: setUploadProgress,
            path: "novel_cover",
          });
          if (onImageUploaded && result.url) {
            onImageUploaded(result.url);
            setImageUrl(result.url);
          }
        } else {
          const file = acceptedFiles[0];
          const formData = new FormData();
          formData.append("file", file);
          formData.append("novel_id", novelId);
          formData.append("bucket", "novels");
          const response = await uploadWithProgress(file, formData);

          if (response.url && response.path) {
            setImageUrl(response.url);
            setCurrentFilePath(response.path);
            toast.success("Image uploaded successfully");
            if (onImageUploaded) {
              onImageUploaded(response.url);
            }
          } else {
            toast.error(response.error || "Failed to upload image");
          }
        }
      } catch (error) {
        console.error("Upload error:", error);
        toast.error("Failed to upload image");
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
    },
    [novelId, onImageUploaded, session?.accessToken, uploadWithProgress]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
      "image/svg+xml": [],
    },
    maxFiles: 1,
    disabled: inReview || !session?.accessToken || isUploading,
  });

  const handleReplaceImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/png,image/jpeg,image/webp,image/svg+xml";
    input.onchange = async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file && session?.accessToken) {
        try {
          setIsUploading(true);
          setUploadProgress(0);
          if (isSupabaseAction) {
            const result = await uploadImageToSupabase({
              file,
              ref_id: Number(novelId),
              onProgress: setUploadProgress,
              path: "novel_cover",
              oldImageUrl: url,
            });
            // console.log("🚀 ~ input.onchange= ~ result:", result);
            if (onImageUploaded && result.url) {
              onImageUploaded(result.url);
              setImageUrl(result.url);
            }
          } else {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("novel_id", novelId);
            formData.append("bucket", "novels");

            const response = await uploadWithProgress(file, formData);

            if (response.url && response.path) {
              setImageUrl(response.url);
              setCurrentFilePath(response.path);
              toast.success("Image uploaded successfully");
              if (onImageUploaded) {
                onImageUploaded(response.url);
              }
            } else {
              toast.error(response.error || "Failed to upload image");
            }
          }
        } catch (error) {
          console.error("Upload error:", error);
          toast.error("Failed to upload image");
        } finally {
          setIsUploading(false);
          setUploadProgress(0);
        }
      }
    };
    input.click();
  }, [novelId, onImageUploaded, session?.accessToken, uploadWithProgress]);

  return (
    <motion.div
      className="relative z-99 aspect-[2/3] w-full overflow-hidden rounded-xl shadow-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="h-full w-full relative z-50">
        {imageUrl ? (
          <motion.div
            className="relative h-full w-full"
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 ">
              <ResponsiveImage
                url={imageUrl}
                className="relative h-full w-full object-cover"
                unoptimized
              />
            </div>

            {!inReview && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-2 right-2"
              >
                <Button
                  onClick={handleReplaceImage}
                  className="relative z-999 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md transition-all duration-200"
                  disabled={isUploading}
                  aria-label="Replace cover image"
                >
                  <Upload className="w-5 h-5" />
                </Button>
              </motion.div>
            )}

            {isUploading && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 p-2"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="relative h-2 w-full rounded-sm bg-gray-200 dark:bg-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="absolute left-0 top-0 h-full rounded-sm bg-brand-500"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {Math.round(uploadProgress)}%
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <div
            {...getRootProps()}
            className={`h-full w-full transition-all duration-200 border-2 border-dashed rounded-xl text-center cursor-pointer flex items-center justify-center
              ${
                isDragActive
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900"
              }`}
          >
            <input {...getInputProps()} disabled={inReview} />
            <motion.div
              className="flex flex-col items-center p-6"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="mb-4"
                animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                  <Upload className="w-8 h-8" />
                </div>
              </motion.div>

              <motion.h4
                className="mb-2 font-semibold text-gray-800 dark:text-white/90 text-lg"
                animate={isDragActive ? { scale: 1.05 } : { scale: 1 }}
              >
                {isDragActive ? "Drop Image Here" : "Drag & Drop Image"}
              </motion.h4>

              <motion.p
                className="mb-4 text-sm text-gray-700 dark:text-gray-400 max-w-xs"
                animate={isDragActive ? { scale: 1.03 } : { scale: 1 }}
              >
                Drag and drop your PNG, JPG, WebP, or SVG image here, or click
                to browse.
              </motion.p>

              <motion.span
                className="font-medium text-blue-500 underline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Browse File
              </motion.span>

              {isUploading && (
                <motion.div
                  className="mt-4 flex items-center justify-center gap-3 w-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="relative h-2 w-full max-w-[200px] rounded-sm bg-gray-200 dark:bg-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="absolute left-0 top-0 h-full rounded-sm bg-brand-500"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {Math.round(uploadProgress)}%
                  </span>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
