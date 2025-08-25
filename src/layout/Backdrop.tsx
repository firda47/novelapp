"use client";
import React from "react";
import { SidebarID, useSidebar } from "../context/SidebarContext";
interface BackdropProps {
  sidebarID?: SidebarID;
}
const Backdrop: React.FC<BackdropProps> = ({ sidebarID }) => {
  const { isMobileOpen, toggleMobileSidebar } = useSidebar(sidebarID);

  if (!isMobileOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
      onClick={toggleMobileSidebar}
    />
  );
};

export default Backdrop;
