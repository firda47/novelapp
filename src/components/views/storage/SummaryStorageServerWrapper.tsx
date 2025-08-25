import { getServerSession } from "next-auth";
import {
  BookAudioIcon,
  ArrowUpIcon,
  HardDriveIcon,
  FileIcon,
  DatabaseIcon,
  ArrowDownIcon,
} from "lucide-react";
import React, { Suspense } from "react";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {
  getBucketStatsAction,
  listBucketsAction,
} from "@/src/lib/services/server/storage-service";
import Badge from "../../ui/badge/Badge";
import TimeAgoCell from "../../atoms/TimeAgoCell";
import { AreaChart, DonutChart } from "./FileTypeChart";
import {
  StorageOverviewSkeleton,
  SummaryBucketListSkeleton,
  SummaryBucketSkeleton,
} from "../../skeleton/SummaryStoragesSkeleton";
import { Bucket } from "@aws-sdk/client-s3";

type StatsType = {
  bucket: string;
  totalFiles: number;
  totalSize: string;
  totalSizeBytes: number;
  fileTypes: {
    [key: string]: number;
  };
};

type BucketType = {
  id: string;
  name: string;
  creationDate: Date;
};

type StoragesType = {
  bucket: BucketType;
  stats: StatsType;
};

export default async function SummaryServersPageWrapper() {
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

  let stats: StoragesType[] = [];

  for (const b of filteredBuckets) {
    if (!b || !b.name) {
      continue;
    }
    stats.push({
      bucket: b,
      stats: await getBucketStatsAction({ bucket: b.name }),
    });
  }

  return (
    <React.Fragment>
      <Suspense fallback={<StorageOverviewSkeleton />}>
        <StorageOverview stats={stats} />
      </Suspense>
      <Suspense fallback={<SummaryBucketListSkeleton />}>
        <SummaryBucketListServers stats={stats} />
      </Suspense>
    </React.Fragment>
  );
}

/**
 * Displays a summary of all storage buckets.
 *
 * @param {{ buckets: { name: string }[] }} props
 * @returns {JSX.Element}
 */
/**
 * @typedef {Object} TotalStatisticsResponse
 * @property {number} totalSize - Total size of all buckets in bytes.
 * @property {number} totalFiles - Total number of files across all buckets.
 * @property {number} growthRate - Percentage of growth compared to the previous month.
 * @property {number} fileGrowth - Percentage of file growth compared to the previous month.
 */

async function StorageOverview({ stats }: { stats: StoragesType[] }) {
  // Calculate total stats across all buckets (you'll need to implement this)
  const totalStats = await calculateTotalStats(stats.map((x) => x.stats));
  // console.log("🚀 ~ StorageOverview ~ totalStats:", totalStats);
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Total Storage Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl dark:bg-blue-900/30">
            <DatabaseIcon className="text-blue-600 size-6 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Storage
            </p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {formatBytes(totalStats.totalSize)}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color="success">
            <ArrowUpIcon className="size-3" />
            {totalStats.growthRate}% from last month
          </Badge>
        </div>
      </div>

      {/* Total Files Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl dark:bg-green-900/30">
            <FileIcon className="text-green-600 size-6 dark:text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Files
            </p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {totalStats.totalFiles.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color={totalStats.fileGrowth > 0 ? "success" : "error"}>
            {totalStats.fileGrowth > 0 ? (
              <ArrowUpIcon className="size-3" />
            ) : (
              <ArrowDownIcon className="size-3" />
            )}
            {Math.abs(totalStats.fileGrowth)}% from last month
          </Badge>
        </div>
      </div>

      {/* Buckets Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl dark:bg-purple-900/30">
            <HardDriveIcon className="text-purple-600 size-6 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Buckets</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {stats.length}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <Badge color="info">Active</Badge>
        </div>
      </div>
    </div>
  );
}

export async function SummaryBucketServers({
  stats,
  bucket,
}: {
  stats: StatsType;
  bucket: BucketType;
}) {
  const fileTypeData = Object.entries(stats?.fileTypes).map(
    ([type, count]) => ({
      type,
      count,
    })
  );

  const sizeHistory = await getBucketSizeHistory(bucket.name); // Implement this function

  return (
    <div className="mt-6 space-y-6">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Bucket Stats Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
            {stats.bucket} Statistics
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">
                Total Files
              </span>
              <span className="font-medium">
                {stats.totalFiles.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">
                Total Size
              </span>
              <span className="font-medium">
                {formatBytes(Number(stats.totalSize))}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Created</span>
              <TimeAgoCell classname="font-medium" date={bucket.creationDate} />
            </div>
          </div>
        </div>

        {/* File Type Distribution */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
            File Type Distribution
          </h2>
          <div className="h-[200px]">
            <DonutChart fileTypeData={fileTypeData} />
          </div>
        </div>
      </div>

      {/* Storage Usage Over Time */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
          Storage Usage Over Time
        </h2>
        <div className="h-[300px]">
          <AreaChart sizeHistory={sizeHistory} />
        </div>
      </div>
    </div>
  );
}

export function SummaryBucketListServers({ stats }: { stats: StoragesType[] }) {
  return (
    <div className="space-y-6">
      {stats.map((bucket, index) => (
        <div
          key={bucket.bucket.id}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
                <BookAudioIcon className="text-gray-800 size-6 dark:text-white/90" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white/90">
                  {bucket.bucket.name}
                </h3>
                <TimeAgoCell
                  classname="mt-1 text-sm text-gray-500 dark:text-gray-400"
                  date={bucket.bucket.creationDate}
                />
              </div>
            </div>
            <Badge color="success">
              <ArrowUpIcon className="size-3" />
              Active
            </Badge>
          </div>

          <Suspense fallback={<SummaryBucketSkeleton />}>
            <SummaryBucketServers stats={bucket.stats} bucket={bucket.bucket} />
          </Suspense>
        </div>
      ))}
    </div>
  );
}

// Helper function to format bytes
function formatBytes(bytes?: number, decimals = 2): string {
  // console.log("🚀 ~ formatBytes ~ bytes:", bytes);

  if (typeof bytes !== "number" || isNaN(bytes) || bytes <= 0) {
    return "0 Bytes";
  }

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(dm)} ${sizes[i] ?? "KB"}`;
}

// Mock functions - implement these based on your actual data
async function calculateTotalStats(stats: StatsType[]) {
  // Implement logic to calculate totals across all buckets

  const totalSize = stats.reduce(
    (acc, stat) => {
      acc.totalSizeBytes += stat.totalSizeBytes;
      acc.totalFiles += stat.totalFiles;

      return acc;
    },
    { totalSizeBytes: 0, totalFiles: 0 }
  );

  return {
    totalSize: totalSize.totalSizeBytes,
    totalFiles: totalSize.totalFiles,

    growthRate: 12.5,
    fileGrowth: 8.2,
  };
}

async function getBucketSizeHistory(bucketName: string) {
  // Implement logic to get historical size data
  const days = 30;
  const now = new Date();

  return {
    dates: Array.from({ length: days }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - (days - i - 1));
      return date.toISOString();
    }),
    sizes: Array.from({ length: days }, (_, i) => {
      // Mock growing data
      const baseSize = 1024 * 1024 * 100; // 100MB
      const growth = 1024 * 1024 * 5 * i; // 5MB per day
      return baseSize + growth;
    }),
  };
}
