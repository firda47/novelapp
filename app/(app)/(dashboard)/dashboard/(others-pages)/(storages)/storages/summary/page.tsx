import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import { SummaryServersPageSkeleton } from "@/src/components/skeleton/SummaryStoragesSkeleton";
import { DynamicLoadingIndicator } from "@/src/components/ui/loading/LoadingIndicator";
import SummaryServersPageWrapper from "@/src/components/views/storage/SummaryStorageServerWrapper";
import { Link2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function StorageSummaryPage() {
  return (
    <div className="mt-6 space-y-6 max-w-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
          Storage Dashboard
        </h1>
        <Link href={"/dashboard/storages"}>
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl cursor-pointer dark:bg-green-900/30">
            <DynamicLoadingIndicator>
              <Link2 className="text-gray-600 size-6 dark:text-gray-400" />
            </DynamicLoadingIndicator>
          </div>
        </Link>
      </div>
      <Suspense fallback={<SummaryServersPageSkeleton />}>
        <SummaryServersPageWrapper />
      </Suspense>
    </div>
  );
}
