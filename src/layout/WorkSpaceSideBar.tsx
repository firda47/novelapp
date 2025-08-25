"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useSidebar } from "../context/SidebarContext";

import { PlusIcon } from "../icons";

interface Chapter {
  id: string;
  data: any;
}

interface WorkSpaceSidebarProps {
  chapters: Chapter[];
  activeChapter: string;
  setActiveChapter: (id: string) => void;
  addChapter: () => void;
}

const WorkSpaceSidebar: React.FC<WorkSpaceSidebarProps> = ({
  chapters,
  activeChapter,
  setActiveChapter,
  addChapter,
}) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  const renderMenuItems = (items: Chapter[]) => (
    <ul className="flex flex-col gap-4">
      {items.map((chapter) => (
        <li key={chapter.id}>
          <button
            onClick={() => setActiveChapter(chapter.id)}
            className={`menu-item group ${
              activeChapter === chapter.id
                ? "menu-item-active"
                : "menu-item-inactive"
            }`}
          >
            <span
              className={`${
                activeChapter === chapter.id
                  ? "menu-item-icon-active"
                  : "menu-item-icon-inactive"
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 4.5A2.5 2.5 0 014.5 2h11A2.5 2.5 0 0118 4.5v11a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 012 15.5v-11z" />
              </svg>
            </span>
            {(isExpanded || isHovered || isMobileOpen) && (
              <span className="menu-item-text">{`Chapter ${chapter.id}`}</span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );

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
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <Image
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2
                  className={`text-xs uppercase flex leading-[20px] text-gray-400 ${
                    !isExpanded && !isHovered
                      ? "lg:justify-center"
                      : "justify-start"
                  }`}
                >
                  {isExpanded || isHovered || isMobileOpen ? "Chapters" : ""}
                </h2>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <button
                    onClick={addChapter}
                    className="text-brand-500 hover:text-brand-600"
                    title="Add Chapter"
                  >
                    <PlusIcon className="w-5 h-5" />
                  </button>
                )}
              </div>
              {renderMenuItems(chapters)}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

// export default WorkSpaceSidebar;
export default WorkSpaceSidebar;
