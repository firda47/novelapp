import { SidebarID } from "@/src/context/SidebarContext";
import { WorkSpaceWidgetSkeleton } from "./WorkSpaceWidgetSekelton";
import { cn } from "@/lib/utils";

const SidebarSkeleton = ({
  count = 5,
  sidebarID = "main",
}: {
  sidebarID?: SidebarID;
  count?: number;
}) => (
  <aside
    role="status"
    className={cn(
      sidebarID === "main" ? "fixed" : "absolute",
      `mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 h-screen w-[290px] z-50 border-r border-gray-200 dark:border-gray-800 animate-pulse`
    )}
  >
    <div className="py-4 space-y-6">
      <WorkSpaceWidgetSkeleton />
      <div className="space-y-4">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="flex items-center justify-between px-2 py-2">
            <div className="flex items-center gap-3 flex-1">
              <div className="h-6 w-6 bg-gray-300 rounded-full dark:bg-gray-700"></div>
              <div className="space-y-2 flex-1">
                <div className="h-2.5 bg-gray-300 rounded-full dark:bg-gray-600 w-4/5"></div>
                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-3/5"></div>
              </div>
            </div>
            <div className="h-5 w-5 bg-gray-300 rounded-md dark:bg-gray-700"></div>
          </div>
        ))}
      </div>
    </div>
  </aside>
);

export default SidebarSkeleton;
