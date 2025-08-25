"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { SidebarNavItem } from "@/src/types/nav";
import { ChevronDown, ChevronRight, FileText } from "lucide-react";
import {
  DocumentationCategoryResponse,
  DocumentationResponse,
} from "@/src/lib/dtos/doc-dto";
import { Button } from "@/components/ui/button";
import React, { memo } from "react";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
const docsConfig = {
  sidebarNav: [
    {
      title: "Getting Started",
      items: [
        {
          title: "Introduction",
          href: "/docs",
          items: [],
        },
      ],
    },
    {
      title: "Installation",
      items: [
        {
          title: "Manual",
          href: "/docs/installation/manual",
          items: [],
        },
      ],
    },
  ],
};

export function DocsNavs({
  documents,
  categories,
}: {
  documents: DocumentationResponse[];
  categories: DocumentationCategoryResponse[];
}) {
  const groupedDocuments = new Map<number, DocumentationResponse[]>();

  documents.forEach((doc) => {
    if (!doc.source_category_id) return;
    if (!groupedDocuments.has(doc.source_category_id)) {
      groupedDocuments.set(doc.source_category_id, []);
    }
    groupedDocuments.get(doc.source_category_id)?.push(doc);
  });

  const filteredCategories = categories.filter((cat) =>
    groupedDocuments.has(cat.category_id)
  );

  return (
    <nav className="flex-1 overflow-y-auto p-2">
      {filteredCategories.length === 0 ? (
        <div className="p-4 text-center text-muted-foreground">
          No documents available
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCategories.map((category) => (
            <div key={category.category_id} className="space-y-1">
              <h4 className="px-2 py-1 text-sm font-medium text-muted-foreground">
                {category.name}
              </h4>
              <div className="space-y-1">
                {groupedDocuments
                  .get(category.category_id)
                  ?.map((doc) => (
                    <DocItem key={doc.documentation_id} doc={doc} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

function DocItem({ doc }: { doc: DocumentationResponse }) {
  const [open, setOpen] = React.useState(false);
  const hasChildren = doc.children && doc.children.length > 0;

  return (
    <div className="space-y-0.5">
      <div className="flex items-center">
        <Link
          href={`/docs/${doc.slug}`}
          className={cn(
            "group flex flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-sm",
            "hover:bg-accent hover:text-accent-foreground",
            "transition-colors duration-150"
          )}
        >
          <MemoizeIcons />
          <span className="truncate">{doc.title}</span>
        </Link>

        {hasChildren && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded-full"
            onClick={(e) => {
              e.preventDefault();
              setOpen(!open);
            }}
          >
            {open ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {hasChildren && open && (
        <div className="ml-6 space-y-0.5">
          {doc.children?.map((child: any) => (
            <Link
              key={child.documentation_id}
              href={`/docs/${doc.slug}/${child.slug}`}
              className={cn(
                "group flex items-center gap-2 rounded-md px-2 py-1.5 pl-6 text-sm",
                "hover:bg-accent hover:text-accent-foreground",
                "transition-colors duration-150"
              )}
            >
              <MemoizeIcons />
              <span className="truncate">{child.title}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
const MemoizeIcons = memo(() => (
  <DynamicLoadingIndicator>
    <FileText className="size-4 mr-2" />
  </DynamicLoadingIndicator>
));
