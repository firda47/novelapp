"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { DynamicLoadingIndicator } from "../ui/loading/LoadingIndicator";

const WorkspaceTabs = ({
  novelId,
  chapterId,
}: {
  novelId: string;
  chapterId: string;
}) => {
  const pathname = usePathname();
  const isEditActive = pathname.endsWith("/edit");
  const isPreviewActive = pathname.endsWith("/preview");
  const getButtonClass = (isActive: boolean) =>
    isActive
      ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800"
      : "text-gray-500 dark:text-gray-400";
  const disabledRedirectEditTab = useMemo(() => {
    return !isEditActive
      ? `/work-space/novel/${novelId}/chapter/${chapterId}/edit`
      : `#`;
  }, [isEditActive]);
  const disabledRedirectPreviewTab = useMemo(() => {
    return !isPreviewActive
      ? `/work-space/novel/${novelId}/chapter/${chapterId}/preview`
      : `#`;
  }, [isPreviewActive]);
  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
      <Link
        href={disabledRedirectEditTab}
        className={`flex-row px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900   dark:hover:text-white ${getButtonClass(
          isEditActive
        )}`}
      >
        <div className="flex flex-row items-center justify-between">
          <span>Edit</span>
          <DynamicLoadingIndicator />
        </div>
      </Link>

      <Link
        href={disabledRedirectPreviewTab}
        className={` px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900   dark:hover:text-white ${getButtonClass(
          isPreviewActive
        )}`}
      >
        <div className="flex flex-row items-center justify-between">
          <span>Preview</span>
          <DynamicLoadingIndicator />
        </div>
      </Link>
    </div>
  );
};

export default WorkspaceTabs;
