"use server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { defaultText } from "@/src/utils/text";
import {
  S3Client,
  PutObjectCommand,
  ListBucketsCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
  CreateBucketCommand,
  DeleteBucketCommand,
} from "@aws-sdk/client-s3";
import { getServerSession } from "next-auth";
import {
  revalidatePath,
  revalidateTag,
  unstable_cache,
  unstable_cacheLife,
  unstable_cacheTag,
} from "next/cache";
import { seaweedConfig } from "../../config/config";

const s3Client = new S3Client({
  endpoint: seaweedConfig.endpoint,
  region: "us-east-1",
  credentials: {
    accessKeyId: seaweedConfig.accessKey,
    secretAccessKey: seaweedConfig.secretKey,
  },
  forcePathStyle: true,
});

export async function uploadImage(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return { error: "Unauthorized", status: 401 };
  }

  const file = formData.get("file") as File;
  const novelId = formData.get("novelId") as string;

  if (!file || !novelId) {
    return { error: "Missing file or novelId", status: 400 };
  }

  // Validasi file
  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/svg+xml",
  ];
  if (!allowedTypes.includes(file.type)) {
    return { error: "Invalid file type", status: 400 };
  }

  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return { error: "File too large", status: 400 };
  }

  try {
    const timestamp = Date.now();
    const randomString = crypto.randomUUID();
    const extension = file.name.split(".").pop();
    const fileName = `cover-image/${timestamp}-${randomString}.${extension}`;
    const storagePath = `novels/${novelId}/${fileName}`;

    const params = {
      Bucket: "images",
      Key: storagePath,
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
    };

    await s3Client.send(new PutObjectCommand(params));

    const downloadURL = `https://storage.fiksiplus.com/images/${storagePath}`;

    return { url: downloadURL, path: storagePath, status: 200 };
  } catch (error) {
    console.error("Upload error:", error);
    return { error: "Failed to upload image", status: 500 };
  }
}

export async function listBucketsAction() {
  "use cache";

  unstable_cacheTag("list-buckets");
  unstable_cacheLife({
    revalidate: 60 * 60 * 24,
  });
  try {
    const response = await s3Client.send(new ListBucketsCommand({}));
    return {
      buckets:
        response.Buckets?.map((bucket) => ({
          id: bucket.Name,
          name: bucket.Name,
          creationDate: bucket.CreationDate,
        })) || [],
    };
  } catch (error: any) {
    throw new Error(`Failed to list buckets: ${error?.message}`);
  }
}
export async function createBucketAction(bucketName: string) {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    throw new Error("Unauthorized");
  }

  if (!bucketName) {
    throw new Error("Bucket name is required");
  }

  // Validasi nama bucket sesuai aturan S3
  const bucketNameRegex = /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/;
  if (!bucketNameRegex.test(bucketName)) {
    throw new Error(
      "Bucket name must be 3-63 characters, lowercase, numbers, dots, or hyphens, and start/end with letter/number"
    );
  }

  try {
    await s3Client.send(
      new CreateBucketCommand({
        Bucket: bucketName,
      })
    );
    revalidatePath("/dashboard/storages");
    revalidateTag("list-buckets");
    return { message: `Bucket "${bucketName}" created successfully` };
  } catch (error: any) {
    console.error("Error creating bucket:", error);
    throw new Error(`Failed to create bucket: ${error.message}`);
  }
}
export async function listFilesAction({
  bucket,
  continuationToken,
  pageSize = 10,
}: {
  bucket: string;
  continuationToken?: string;
  pageSize?: number;
}) {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    throw new Error("Unauthorized");
  }

  if (!bucket) {
    throw new Error("Missing bucket name");
  }

  try {
    const response = await s3Client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        MaxKeys: pageSize,
        ContinuationToken: continuationToken,
      })
    );

    return {
      files:
        response.Contents?.map((item) => ({
          id: item.Key,
          name: item.Key?.split("/").pop() || item.Key,
          url: `https://storage.fiksiplus.com/${bucket}/${item.Key}`,
          size: item.Size ? `${(item.Size / 1024).toFixed(2)} KB` : "Unknown",
          lastModified: item.LastModified,
        })) || [],
      nextContinuationToken: response.NextContinuationToken,
      isTruncated: response.IsTruncated,
    };
  } catch (error: any) {
    console.error("Error listing files:", error);
    throw new Error(`Failed to list files: ${error?.message}`);
  }
}
/**
 * Delete a bucket by name.
 *
 * @param {string} bucketName - the name of the bucket to delete
 *
 * @throws {Error} if the user is not authorized
 * @throws {Error} if the bucket name is not provided
 * @throws {Error} if the bucket does not exist
 *
 * @returns {Promise<object>} an object with a message property
 *  containing a success message if the bucket was deleted successfully
 */

/**
 * Delete a bucket by name.
 *
 * @param {string} bucketName - the name of the bucket to delete
 *
 * @throws {Error} if the user is not authorized
 * @throws {Error} if the bucket name is not provided
 * @throws {Error} if the bucket does not exist
 *
 * @returns {Promise<object>} an object with a message property
 *  containing a success message if the bucket was deleted successfully
 */
export async function deleteBucketAction(bucketName: string) {
  if (!bucketName) {
    throw new Error("Bucket name is required");
  }

  try {
    await s3Client.send(
      new DeleteBucketCommand({
        Bucket: bucketName,
      })
    );
    revalidatePath("/dashboard/storages");
    revalidateTag("list-buckets");
    return { message: `Bucket "${bucketName}" deleted successfully` };
  } catch (error: any) {
    console.error("Error deleting bucket:", error);
    throw new Error(`Failed to delete bucket: ${error.message}`);
  }
}
export async function deleteFileAction({
  bucket,
  key,
}: {
  bucket: string;
  key: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    throw new Error("Unauthorized");
  }

  if (!bucket || !key) {
    throw new Error("Missing bucket or key");
  }

  try {
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: bucket,
        Key: key,
      })
    );
    revalidatePath(`/dashboard/storages/${bucket}`);
    revalidatePath("list-bucket");
    return { message: "File deleted successfully" };
  } catch (error: any) {
    console.error("Error deleting file:", error);
    throw new Error(`Failed to delete file: ${error?.message}`);
  }
}

export async function getBucketStatsAction({ bucket }: { bucket: string }) {
  try {
    let totalFiles = 0;
    let totalSize = 0;
    const fileTypes: { [key: string]: number } = {};
    let continuationToken: string | undefined;

    // Loop untuk mengambil semua objek dengan paginasi
    do {
      const response = await s3Client.send(
        new ListObjectsV2Command({
          Bucket: bucket,
          ContinuationToken: continuationToken,
        })
      );

      // Hitung statistik
      response.Contents?.forEach((item) => {
        totalFiles++;
        if (item.Size) {
          totalSize += item.Size;
        }
        const extension =
          item.Key?.split(".").pop()?.toLowerCase() || "unknown";
        fileTypes[extension] = (fileTypes[extension] || 0) + 1;
      });

      continuationToken = response.NextContinuationToken;
    } while (continuationToken);

    // Konversi ukuran ke MB
    const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);

    return {
      bucket,
      totalFiles,
      totalSize: totalSizeMB,
      totalSizeBytes: Number(totalSize),
      fileTypes,
    };
  } catch (error: any) {
    console.error("Error getting bucket stats:", error);
    throw new Error(`Failed to get bucket stats: ${error?.message}`);
  }
}
