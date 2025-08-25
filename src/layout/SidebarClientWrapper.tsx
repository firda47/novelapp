"use client";

import { SidebarID, useSidebar } from "@/src/context/SidebarContext";
import React from "react";

interface SidebarClientWrapperProps {
  children: React.ReactNode;
  sidebarID?: SidebarID;
}

export default function SidebarClientWrapper({
  children,
  sidebarID,
}: SidebarClientWrapperProps) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar(sidebarID);

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
      ? "lg:ml-[290px]"
      : "lg:ml-[90px]";

  return (
    <div
      className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
    >
      {children}
    </div>
  );
}
