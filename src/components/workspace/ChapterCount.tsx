import { useChapterGetter } from "@/src/context/ChapterContext";
import { useSidebar } from "@/src/context/SidebarContext";
import { truncateText } from "@/src/utils/text";
import clsx from "clsx";
import { useSearchParams } from "next/navigation";
import { memo } from "react";

const ChapterCount = () => {
  const { isMobileOpen } = useSidebar();
  const { chapters, activeChapter } = useChapterGetter();
  const chapterCount = chapters.length;
  const title =
    useSearchParams().get("chapter_title") ??
    activeChapter?.title ??
    "Enjoy your writing experience!";
  return (
    <div
      className={clsx(
        chapterCount > 1 ? "lg:flex-row" : "lg:flex-col",
        "flex flex-col items-center justify-start lg:gap-2 gap-2"
      )}
    >
      <h2 className="text-md font-semibold text-gray-800 dark:text-white/90 overflow-hidden">
        {isMobileOpen ? truncateText(title, 16) : title}
      </h2>
    </div>
  );
};

export default ChapterCount;
