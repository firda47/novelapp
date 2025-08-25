import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import { listBucketsAction } from "@/src/lib/services/server/storage-service";
import { getServerSession } from "next-auth";
import BucketsClient from "./BucketsClient";

export default async function StorageServerWrapper() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <p className="text-red-500">You must be logged in to access this page.</p>
    );
  }

  const { buckets } = await listBucketsAction();
  const filteredBuckets = buckets.filter(
    (bucket) =>
      bucket.id !== undefined &&
      bucket.name !== undefined &&
      bucket.creationDate !== undefined
  ) as { id: string; name: string; creationDate: Date }[];
  return <BucketsClient session={session} initialBuckets={filteredBuckets} />;
}
