"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import {
  deleteFileAction,
  listFilesAction,
} from "@/src/lib/services/server/storage-service";
import { FileRow } from "../../folder/Folder";
import { Button } from "@/components/ui/button";
import EmptyComponent from "../projects/EmptyComponent";

interface FilesClientProps {
  bucket: string;
  initialData: {
    files: {
      id: string;
      name: string;
      url: string;
      size: string;
      lastModified: Date;
    }[];
    nextContinuationToken?: string;
    isTruncated: boolean;
  };
}

export default function FilesClient({ bucket, initialData }: FilesClientProps) {
  const { data: session } = useSession();
  const [files, setFiles] = useState(initialData.files);
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [continuationToken, setContinuationToken] = useState<
    string | undefined
  >(initialData.nextContinuationToken);
  const [hasMore, setHasMore] = useState(initialData.isTruncated);
  const pageSize = 10;

  const fetchFiles = useCallback(
    async (token?: string) => {
      if (!session?.accessToken) {
        toast.error("Please log in to view files");
        return;
      }

      setLoading(true);
      try {
        const data = await listFilesAction({
          bucket,
          continuationToken: token,
          pageSize,
        });
        if (data.files.length > 0) {
          setFiles((prev) => {
            const newFiles = token ? [...prev, ...data.files] : data.files;

            return newFiles.map((file) => ({
              id: file.id ?? "default-id",
              name: file.name ?? "default-name",
              url: file.url,
              size: file.size,
              lastModified: file.lastModified ?? new Date(),
            }));
          });

          setContinuationToken(data.nextContinuationToken);
          setHasMore(data?.isTruncated ?? false);
        }
      } catch (error: any) {
        console.error("Error fetching files:", error);
        toast.error("Failed to load files", { description: error?.message });
      } finally {
        setLoading(false);
      }
    },
    [session?.accessToken, bucket]
  );

  useEffect(() => {
    if (initialData.files.length === 0 && session?.accessToken) {
      fetchFiles();
    }
  }, [session?.accessToken, fetchFiles, initialData.files.length]);

  const handleDelete = async (fileId: string) => {
    if (!session?.accessToken) {
      toast.error("Please log in to delete files");
      return;
    }

    try {
      await deleteFileAction({ bucket, key: fileId });
      setFiles((prev) => prev.filter((file) => file.id !== fileId));
      toast.success("File deleted successfully");
    } catch (error: any) {
      console.error("Delete error:", error);
      toast.error("Failed to delete file", { description: error?.message });
    }
  };

  const loadMore = () => {
    if (hasMore && continuationToken) {
      fetchFiles(continuationToken);
    }
  };
  const uploadWithProgress = useCallback(
    async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);

      return new Promise<{ url?: string; path?: string; error?: string }>(
        (resolve) => {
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
              resolve({
                error: response.error || "Failed to upload file",
                // details: response.details,
              });
            }
          };
          xhr.onerror = () => {
            resolve({ error: "Failed to upload file due to network error" });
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
    [session?.accessToken, bucket]
  );

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0 || !session?.accessToken) {
        toast.error("Please log in to upload files");
        return;
      }

      const file = acceptedFiles[0];
      try {
        const response = await uploadWithProgress(file);

        if (response.url && response.path) {
          setFiles(
            (prev) =>
              [
                {
                  id: response.path,
                  name: file.name,
                  url: response.url,
                  size: `${(file.size / 1024).toFixed(2)} KB`,
                  lastModified: new Date(),
                },
                ...prev,
              ] as any
          );
          toast.success("File uploaded successfully");
        } else {
          toast.error(response.error || "Failed to upload file", {});
        }
      } catch (error: any) {
        console.error("Upload error:", error);
        toast.error("Failed to upload file", { description: error.message });
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
    },
    [session?.accessToken, uploadWithProgress]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
      "image/svg+xml": [],
      "audio/mpeg": [], // For MP3 files
      "audio/wav": [], // For WAV files
      "audio/ogg": [], // For OGG files
    },
    maxFiles: 1,
    disabled: !session?.accessToken || isUploading,
  });
  return (
    <div>
      <div className="mb-6">
        {!["users", "novels"].includes(bucket) && (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-6 text-center ${
              isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
            } ${!session?.accessToken || isUploading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <input {...getInputProps()} />
            {isUploading ? (
              <div className="w-full">
                <p className="text-gray-500 mb-2">Uploading...</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  {Math.round(uploadProgress)}%
                </p>
              </div>
            ) : (
              <>
                <p className="text-gray-500">
                  Drag & drop a file here, or click to select one
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Supported formats: PNG, JPEG, WEBP, SVG, or MP3
                </p>
              </>
            )}
          </div>
        )}
      </div>
      {files.length === 0 ? (
        <EmptyComponent
          title="No files found"
          subTitle="This Bucket have no files yet"
        />
      ) : (
        <>
          <ul className="border border-gray-700 rounded-lg">
            {files.map((file, index) => (
              <FileRow
                index={index}
                key={file.id}
                file={file}
                onDelete={() => handleDelete(file.id)}
              />
            ))}
          </ul>
          {hasMore && (
            <div className="mt-4 text-center">
              <Button onClick={loadMore} disabled={loading}>
                Load More
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
