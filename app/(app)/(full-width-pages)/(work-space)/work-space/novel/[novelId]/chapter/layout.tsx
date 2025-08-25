import LayoutSkeleton from "@/src/components/skeleton/LayoutSkeleton";
import WorkspaceLayout from "@/src/components/workspace/WorkSpaceLayout";
import roundus from "@/src/utils/sleep";

import { notFound } from "next/navigation";
import { Suspense } from "react";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{
    novelId: string;
    chapterId: string;
  }>;
}) {
  // Cek sesi

  return (
    <div className="min-h-screen xl:flex flex-1">
      <Suspense fallback={<LayoutSkeleton />}>
        <WorkspaceLayout params={params}>{children}</WorkspaceLayout>
      </Suspense>
    </div>
  );
}
