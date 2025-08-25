"use client";

import { useSidebar } from "@/src/context/SidebarContext";
import WorkspaceHeader from "./WorkSpaceHeader";
import { cn } from "@/lib/utils";

export function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Hitung margin berdasarkan status sidebar
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
      ? "lg:ml-[290px]"
      : "lg:ml-[90px]";

  return (
    <div
      className={cn(
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        `flex-1 transition-all duration-300 ease-in-out ${mainContentMargin} `
      )}
    >
      {/* Header */}
      <WorkspaceHeader />
      {/* Page Content */}
      <div className="p-4 mx-auto max-w-[var(--breakpoint-2xl)] md:p-6 ">
        {children}
      </div>
    </div>
  );
}
