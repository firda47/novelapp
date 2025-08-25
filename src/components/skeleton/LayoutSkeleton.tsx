import { SidebarID } from "@/src/context/SidebarContext";
import AppHeaderSkeleton from "./AppHeaderSkeleton";
import ParagraphSkeleton from "./ParagraphSkeleton";
import SidebarSkeleton from "./SidebarSkeleton";

const LayoutSkeleton = ({ sidebarID }: { sidebarID?: SidebarID }) => (
  <div className="min-h-screen flex flex-col lg:flex-row w-full">
    {/* Sidebar */}
    <div className="lg:block hidden">
      <SidebarSkeleton count={8} sidebarID={sidebarID} />
    </div>

    {/* Main Content */}
    <div className="flex-1 w-full lg:ml-[290px]">
      <AppHeaderSkeleton />
      <div className="p-4 w-full mx-auto max-w-[--breakpoint-2xl] gap-6 sm:gap-8 md:p-6">
        <ParagraphSkeleton />
        <ParagraphSkeleton />
        <ParagraphSkeleton />
        <ParagraphSkeleton />
      </div>
    </div>
  </div>
);
export default LayoutSkeleton;
