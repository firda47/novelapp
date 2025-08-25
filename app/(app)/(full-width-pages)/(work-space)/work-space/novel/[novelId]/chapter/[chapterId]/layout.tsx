import AppHeaderSkeleton from "@/src/components/skeleton/AppHeaderSkeleton";
import ChapterLayout from "@/src/layout/ChapterLayout";
import { Suspense } from "react";

interface ChapterLayoutProps {
  children: React.ReactNode;
  params: Promise<{ novelId: string; chapterId: string }>;
}

export default async function ChapterLayoutWrapper({
  children,
  params,
}: ChapterLayoutProps) {
  return (
    <Suspense fallback={<AppHeaderSkeleton />}>
      <ChapterLayout params={params}>{children}</ChapterLayout>
    </Suspense>
  );
}
