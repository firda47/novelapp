import React, { memo, ReactNode } from "react";
import { cn } from "@/lib/utils"; // Sesuaikan dengan lokasi util classNames milikmu
import { SidebarID } from "../context/SidebarContext";

interface AppHeaderLayoutProps {
  isMobileOpen: boolean;
  children: React.ReactNode;
  sidebarID?: SidebarID;
}
interface SidebarProps {
  isExpanded: boolean;
  isMobileOpen: boolean;
  isHovered: boolean;
  setIsHovered: (hovered: boolean) => void;
  children: ReactNode;
  sidebarID: SidebarID;
}

export const SidebarLayout = memo(
  ({
    isExpanded,
    isMobileOpen,
    isHovered,
    setIsHovered,
    children,
    sidebarID,
  }: SidebarProps) => {
    return (
      <aside
        className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
              ? "w-[290px]"
              : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
        onMouseEnter={() => !isExpanded && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </aside>
    );
  }
);

export const AppHeaderLayout = memo(
  ({ isMobileOpen, sidebarID, children }: AppHeaderLayoutProps) => {
    return (
      <header
        className={cn(
          "sticky top-0 flex w-full bg-white border-gray-200 dark:border-gray-800 dark:bg-gray-900 lg:border-b",
          isMobileOpen ? "z-[999]" : "z-0"
          // sidebarID === "main" ? "z-0" : "z-[999]"
        )}
      >
        {children}
      </header>
    );
  }
);
