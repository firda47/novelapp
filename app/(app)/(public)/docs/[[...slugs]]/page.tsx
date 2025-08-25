import ParagraphSkeleton from "@/src/components/skeleton/ParagraphSkeleton";
import EditorReadOnly from "@/src/components/views/docs/ReadOnlyEditor";
import Constant from "@/src/constants";
import { getDocumentationBySlug } from "@/src/lib/services/server/doc-service";
import { Suspense } from "react";
interface DocsPageProps {
  params: Promise<{ slugs: string[] }>;
}

/*************  ✨ Windsurf Command ⭐  *************/
/*******  0e01d1f0-8bb7-4496-a6d3-5fb1ca64ccf9  *******/ export default function DocsPage({
  params,
}: DocsPageProps) {
  /**
   * This component is responsible for rendering documentation based on the provided slug.
   * If the slug is not found, it will render a skeleton of 5 paragraphs.
   *
   * @param {DocsPageProps} props - The props for this component.
   * @returns {ReactElement} - The rendered component.
   */
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-2 items-center justify-between">
          {Array(5)
            .fill(0)
            .map((index, item) => (
              <ParagraphSkeleton key={index + item} />
            ))}
        </div>
      }
    >
      <DocsPageWrapper params={params} />
    </Suspense>
  );
}

async function DocsPageWrapper({ params }: DocsPageProps) {
  const resolvedParams = (await params) as { slugs: string[] };

  if (!resolvedParams.slugs || resolvedParams.slugs.length === 0) {
    return (
      <EditorReadOnly data={Constant.FALLBACK_DOCS} editorRef={null} readonly />
    );
  }

  const lastSluce = resolvedParams.slugs[resolvedParams.slugs.length - 1];

  const resp = await getDocumentationBySlug(lastSluce);

  if (
    resp.status_code !== 200 ||
    !resp.payload.data ||
    !resp.payload.data.content
  ) {
    return (
      <div className="flex flex-col gap-2 items-center justify-between">
        {Array(5)
          .fill(0)
          .map((index, item) => (
            <ParagraphSkeleton key={index + item} />
          ))}
      </div>
    );
  }

  return (
    <EditorReadOnly
      data={JSON.parse(resp.payload.data.content)}
      editorRef={null}
      readonly
    />
  );
}
