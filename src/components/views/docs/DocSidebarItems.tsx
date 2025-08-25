"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import Link from "next/link";
import { useSidebar } from "@/src/context/SidebarContext";
import { DocumentationSidebar } from "@/src/lib/dtos/doc-dto";
import { SidebarLayout } from "@/src/layout/ParentLayout";
import { HorizontaLDots } from "@/src/icons";
import Image from "next/image";
import Constant from "@/src/constants";

interface DocsInternalSidebarClientProps {
  documents: DocumentationSidebar[];
}

interface DocsInternalSidebarClientProps {
  documents: DocumentationSidebar[];
  children: React.ReactNode;
}

export function DocsInternalSidebarClient({
  documents,
  children,
}: DocsInternalSidebarClientProps) {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } =
    useSidebar("docs");

  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const submenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [submenuHeights, setSubmenuHeights] = useState<Record<string, number>>(
    {}
  );

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    const heights: Record<string, number> = {};
    Object.entries(submenuRefs.current).forEach(([id, el]) => {
      if (el) {
        heights[id] = el.scrollHeight;
      }
    });
    setSubmenuHeights(heights);
  }, [documents]);

  const renderDocument = (doc: DocumentationSidebar, level: number = 0) => {
    const hasChildren = doc.children && doc.children.length > 0;
    const isOpen = openItems[doc.documentation_id] || false;
    const submenuKey = doc.documentation_id;

    return (
      <div key={doc.documentation_id} className="flex flex-col gap-1">
        <button
          onClick={() => hasChildren && toggleItem(doc.documentation_id)}
          className={`
            menu-item group
            ${isOpen ? "menu-item-active" : "menu-item-inactive"}
            ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"}
            ${level > 0 ? `ml-${Math.min(level * 3, 9)}` : ""}
          `}
        >
          <span
            className={`
              ${isOpen ? "menu-item-icon-active" : "menu-item-icon-inactive"}
            `}
          >
            <FileText className="w-4 h-4" />
          </span>
          {(isExpanded || isHovered || isMobileOpen) && (
            <span className="menu-item-text">{doc.title}</span>
          )}
          {hasChildren && (isExpanded || isHovered || isMobileOpen) && (
            <ChevronDown
              className={`
                ml-auto w-4 h-4 transition-transform duration-200
                ${isOpen ? "rotate-180 text-brand-500" : ""}
              `}
            />
          )}
        </button>

        {hasChildren && (isExpanded || isHovered || isMobileOpen) && (
          <div
            ref={(el) => {
              submenuRefs.current[submenuKey] = el;
            }}
            className="transition-all duration-300 overflow-hidden"
            style={{
              height: isOpen ? (submenuHeights[submenuKey] ?? "auto") : 0,
            }}
          >
            <ul className="mt-2 space-y-1 ml-6">
              {doc.children.map((child: DocumentationSidebar) => (
                <li key={child.documentation_id}>
                  {renderDocument(child, level + 1)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <SidebarLayout
      isExpanded={isExpanded}
      isMobileOpen={isMobileOpen}
      isHovered={isHovered}
      setIsHovered={setIsHovered}
      sidebarID="docs"
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>{children && children}</>
          ) : (
            <Image src={Constant.smallLogo} alt="Logo" width={32} height={32} />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4 mt-0.5">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Available Documentations"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {documents.length === 0 ? (
                <div className="text-center text-muted-foreground">
                  No documents available
                </div>
              ) : (
                documents.map((doc) => renderDocument(doc))
              )}
            </div>
          </div>
        </nav>
      </div>
    </SidebarLayout>
  );
}
