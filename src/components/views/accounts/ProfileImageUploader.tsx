import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Avatar as AvatarSHADN,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { splitName } from "@/src/utils/text";
import Avatar from "../../ui/avatar/Avatar";
import { uploadImageToSupabase } from "@/src/hooks/useUploadImage";
import { LoadingToast } from "../../ui/loading/LoadingToast";

interface ProfileImageUploaderProps {
  url: string | null;
  onImageUploaded: (url: string) => void;
  supabasemode: boolean;
}

export function ProfileImageUploader({
  url,
  supabasemode,
  onImageUploaded,
}: ProfileImageUploaderProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(url);
  const [currentFilePath, setCurrentFilePath] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { data: session } = useSession();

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
      setIsUploading(false);
      setUploadProgress(0);

      try {
        if (supabasemode) {
          const result = await uploadImageToSupabase({
            file: acceptedFiles[0],
            ref_id: session.user.user_id!,
            onProgress: setUploadProgress,
            path: "users/profile",
          });
          if (onImageUploaded && result.url) {
            onImageUploaded(result.url);
            setImageUrl(result.url);
          }
        } else {
          const file = acceptedFiles[0];
          const formData = new FormData();
          formData.append("file", file);
          formData.append("bucket", "users"); // Menggunakan bucket avatars

          const response = await uploadWithProgress(file, formData);

          if (response.url && response.path) {
            setImageUrl(response.url);
            setCurrentFilePath(response.path);
            toast.success("Profile image uploaded successfully");
            onImageUploaded(response.url);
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
    [onImageUploaded, session?.accessToken, uploadWithProgress]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
    },
    maxFiles: 1,
    disabled: !session?.accessToken || isUploading,
  });

  const handleReplaceImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/png,image/jpeg,image/webp";
    input.onchange = async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (!file || !session?.accessToken) {
        // console.log("No file selected, skipping upload.");
        return;
      }

      setIsUploading(true);
      setUploadProgress(0);
      try {
        if (supabasemode) {
          const result = await uploadImageToSupabase({
            file,
            ref_id: session.user.user_id!,
            onProgress: setUploadProgress,
            oldImageUrl: url,
            path: "users/profile",
          });
          // console.log("🚀 ~ input.onchange= ~ result:", result);

          if (onImageUploaded && result.url) {
            onImageUploaded(result.url);
            setImageUrl(result.url);
          }
        } else {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("bucket", "users");
          const response = await uploadWithProgress(file, formData);
          if (response.url && response.path) {
            setImageUrl(response.url);
            setCurrentFilePath(response.path);
            toast.success("Profile image uploaded successfully");
            onImageUploaded(response.url);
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
    };
    input.click();
  }, [onImageUploaded, session?.accessToken, uploadWithProgress]);

  useEffect(() => {
    if (isUploading) {
      toast.custom((t) => (
        <LoadingToast
          title="Pictures Uploading"
          description="Processing your picture, please wait"
          progress={uploadProgress > 0 ? uploadProgress : 0}
        />
      ));
    }
  }, [isUploading, uploadProgress]);
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        className="relative rounded-full overflow-hidden "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {imageUrl ? (
          <>
            <Avatar
              src={imageUrl}
              fallback={splitName(session?.user.display_name)}
              size="extralarge"
              status="online"
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-black/50 flex items-center justify-center"
            >
              <Button
                onClick={handleReplaceImage}
                className="p-2 bg-white/90 hover:bg-white text-black rounded-full"
                disabled={isUploading}
                aria-label="Change profile photo"
              >
                <Upload className="w-5 h-5" />
              </Button>
            </motion.div>
          </>
        ) : (
          <div
            {...getRootProps()}
            className={`h-full w-full transition-all duration-200 flex items-center justify-center cursor-pointer ${
              isDragActive
                ? "bg-blue-50 dark:bg-blue-900/20"
                : "bg-gray-100 dark:bg-gray-800"
            }`}
          >
            <input {...getInputProps()} />
            <div className="text-center p-4">
              <Upload className="w-8 h-8 mx-auto text-gray-500 mb-2" />
            </div>
          </div>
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
    </div>
  );
}
