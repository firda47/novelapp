import { ContentFilterAnalysisSkeleton } from "./ContentFilterAnalysisSkeleton";
import ParagraphSkeleton from "./ParagraphSkeleton";

const PreviewChapterSkeleton = () => (
  <>
    <div className="flex-1 min-w-0">
      <div className="flex flex-col border border-gray-200 bg-white rounded-lg shadow-md dark:border-gray-700 dark:bg-gray-800 p-6 h-full">
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <ParagraphSkeleton key={index} />
          ))}
      </div>
    </div>

    {/* Sticky Filter Sidebar */}
    <div className="overflow-hidden lg:w-96 lg:sticky lg:top-20 lg:h-[calc(100vh-120px)] lg:overflow-y-auto">
      <ContentFilterAnalysisSkeleton />
    </div>
  </>
);

export default PreviewChapterSkeleton;
