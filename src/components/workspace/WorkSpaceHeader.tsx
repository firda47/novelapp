"use client";

import { useState, useEffect, useRef, memo } from "react";
import { ThemeToggleButton } from "../common/ThemeToggleButton";
import { useSidebar } from "@/src/context/SidebarContext";
import SaveButton from "./SaveButton";

import ReminderChapter from "./ReminderChapter";
import { useChapterGetter } from "@/src/context/ChapterContext";
import { Info, LayoutDashboard, Mouse } from "lucide-react";
import { RedoButton } from "./Redo";
import { UndoButton } from "./UndoButton";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import EditorOverviewGuide from "../place-holder/WorkspaceOverview";
const WorkspaceHeader = () => {
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);

  const { toggleSidebar, toggleMobileSidebar } = useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const toggleApplicationMenu = () => {
    setApplicationMenuOpen(!isApplicationMenuOpen);
  };
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Left section - Sidebar toggle and chapter info */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-lg hover:bg-accent"
            onClick={handleToggle}
            aria-label="Toggle Sidebar"
          >
            <LayoutDashboard className="h-5 w-5" />
          </Button>

          {/* Mobile chapter count */}
          <div className="lg:hidden">
            <ChapterCount />
          </div>

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-lg hover:bg-accent lg:hidden"
            onClick={toggleApplicationMenu}
          >
            <LayoutDashboard className="h-5 w-5" />
          </Button>

          {/* Desktop chapter info */}
          <div className="hidden items-center gap-4 lg:flex">
            <ChapterCount />
            <ReminderChapter />
          </div>
        </div>

        {/* Right section - Actions */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <ThemeToggleButton />

            <div className="hidden items-center gap-1 sm:flex">
              <UndoButton />
              <RedoButton />
            </div>
            <SaveButton />
          </div>
        </div>
      </div>
    </header>
  );
};
const ChapterCount = () => {
  const { chapters } = useChapterGetter();
  return (
    <div className="flex items-center gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {chapters.length > 0
                ? `${chapters.length} Chapters`
                : "Let's finish your first chapter!"}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};
const LayoutButton = memo(
  ({
    isApplicationMenuOpen,
    children,
  }: {
    isApplicationMenuOpen: boolean;
    children: React.ReactNode;
  }) => {
    return (
      <div
        className={`${
          isApplicationMenuOpen ? "flex" : "hidden"
        } items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none`}
      >
        {children}
      </div>
    );
  }
);
export default WorkspaceHeader;
