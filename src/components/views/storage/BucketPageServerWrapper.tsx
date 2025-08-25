import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { listFilesAction } from "@/src/lib/services/server/storage-service";
import { getServerSession } from "next-auth";
import FilesClient from "./FilesClient";

export default async function BucketPageServerWrapper({
  params,
}: {
  params: Promise<{ bucket: string }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  if (!session) {
    return (
      <p className="text-red-500">You must be logged in to access this page.</p>
    );
  }

  if (!resolvedParams.bucket || resolvedParams.bucket === "empty") {
    return <p className="text-red-500">Bucket name not found.</p>;
  }
  const initialData = await listFilesAction({ bucket: resolvedParams.bucket });

  return (
    <FilesClient
      bucket={resolvedParams.bucket}
      initialData={initialData as any}
    />
  );
}
