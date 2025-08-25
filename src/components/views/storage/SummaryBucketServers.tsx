import { getBucketStatsAction } from "@/src/lib/services/server/storage-service";
import { ArrowUpIcon, BookAudioIcon } from "lucide-react";
import Badge from "../../ui/badge/Badge";
import TimeAgoCell from "../../atoms/TimeAgoCell";
import { Suspense } from "react";
import LoadingIndicator from "../../ui/loading/LoadingIndicator";

export async function SummaryBucketServers({
  bucket,
}: {
  bucket: {
    id: string;
    name: string;
    creationDate: Date;
  };
}) {
  const stats = await getBucketStatsAction({ bucket: bucket.name });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Bucket Statistics: {stats.bucket}
      </h1>
      <div className="bg-gray-100 p-4 rounded-lg shadow">
        <p>
          <strong>Total Files:</strong> {stats.totalFiles}
        </p>
        <p>
          <strong>Total Size:</strong> {stats.totalSize} MB
        </p>
        <h2 className="text-lg font-semibold mt-4">File Types</h2>
        <ul className="list-disc pl-6 mb-4">
          {Object.entries(stats.fileTypes).map(([type, count]) => (
            <li key={type}>
              {type.toUpperCase()}: {count} files
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default async function SummaryBucketListServers({
  initializeBuckets,
}: {
  initializeBuckets: { id: string; name: string; creationDate: Date }[];
}) {
  return (
    <div>
      {initializeBuckets.map((bucket, index) => (
        <div key={index}>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <BookAudioIcon className="text-gray-800 size-6 dark:text-white/90" />
            </div>

            <div className="flex items-end justify-between mt-5">
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {bucket.name}
                </span>
                <TimeAgoCell
                  classname="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90"
                  date={bucket.creationDate}
                />
              </div>
              <Badge color="success">
                <ArrowUpIcon />
                11.01%
              </Badge>
            </div>
          </div>
          <Suspense fallback={<LoadingIndicator />}>
            <SummaryBucketServers
              bucket={{
                id: bucket.id,
                name: bucket.name,
                creationDate: bucket.creationDate,
              }}
            />
          </Suspense>
        </div>
      ))}
    </div>
  );
}
