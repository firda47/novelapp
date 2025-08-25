import ParagraphSkeleton from "@/src/components/skeleton/ParagraphSkeleton";
import EditorPage from "@/src/components/views/docs/Editor";
import Constant from "@/src/constants";
import { Suspense } from "react";

export default function DocsPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <div className="min-w-full">
      <Suspense fallback={<ParagraphSkeleton />}>
        <DocsPageServerWrapper params={params} />
      </Suspense>
    </div>
  );
}

async function DocsPageServerWrapper({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = await params;

  return <EditorPage slug={resolvedParams.slug} />;
}
