import * as React from "react";
import { getServerSession } from "next-auth";
import LayoutSkeleton from "@/src/components/skeleton/LayoutSkeleton";
import { DocSidebars } from "@/src/components/views/docs/DocsHeader";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import {
  getAllCategories,
  getDocumentationTree,
} from "@/src/lib/services/server/doc-service";
import { CreateDoc } from "@/src/components/views/docs/CreateDocumentationDialog";
import SaveDoc from "@/src/components/views/docs/SaveDoc";
import { CreateCat } from "@/src/components/views/docs/CreateCategory";
import Constant from "@/src/constants";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { GalleryVerticalEnd, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UndoButton } from "@/src/components/workspace/UndoButton";
import { RedoButton } from "@/src/components/workspace/Redo";
import { DocumentationCategoryResponse } from "@/src/lib/dtos/doc-dto";
import { DocumentationProvider } from "@/src/context/DocumentationContext";
import { DocumentationCategoryProvider } from "@/src/context/DocumentationCategoryContext";
import { ClearButton } from "@/src/components/workspace/Clear";
import Link from "next/link";

interface DocsLayoutProps {
  children: React.ReactNode;
}

export default async function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <React.Suspense fallback={<LayoutSkeleton sidebarID="docs" />}>
      <DocsLayoutServerWrapper>{children}</DocsLayoutServerWrapper>
    </React.Suspense>
  );
}
async function DocsLayoutServerWrapper({ children }: DocsLayoutProps) {
  const session = await getServerSession(authOptions);

  if (
    !session ||
    !session.accessToken ||
    session.user.role === "user" ||
    session.user.role === "creator"
  ) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  const [respDocTree, respDocCat] = await Promise.all([
    getDocumentationTree(),
    getAllCategories(),
  ]);

  if (respDocTree.status_code !== 200) {
    return (
      <ErrorComponent
        error={respDocTree.payload.errors[0]}
        title={respDocTree.message}
      />
    );
  }
  if (respDocCat.status_code !== 200) {
    return (
      <ErrorComponent
        error={respDocCat.payload.errors[0]}
        title={respDocCat.message}
      />
    );
  }

  const documents = respDocTree.payload.data ?? Constant.MOCK_SIDEBARE_TREE;

  const docCat: DocumentationCategoryResponse[] = respDocCat.payload.data ?? [];
  return (
    <DocumentationProvider session={session} initialDocuments={documents}>
      <DocumentationCategoryProvider initialCategories={docCat}>
        <div
          style={
            {
              "--sidebar-width": "calc(var(--spacing) * 72)",
              "--header-height": "calc(var(--spacing) * 12)",
            } as React.CSSProperties
          }
          className="flex flex-col md:flex-row gap-4 min-h-screen"
        >
          <aside className="hidden md:block w-64 shrink-0 sticky top-[--header-height] h-[calc(100vh-var(--header-height))] bg-background border-r">
            <DocSidebars session={session} />
          </aside>
          <div className="flex-1 transition-all duration-300 ease-in-out">
            <div className="w-full max-w-screen flex-1">
              <header className="flex-1 bg-background flex h-16 shrink-0 items-center gap-2 border-b px-3 sticky top-0  z-10 max-w-full justify-between">
                <div className="flex items-center gap-2 max-w-full ">
                  <div className="md:hidden p-4 items-end">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Menu className="h-6 w-6" />
                          <span className="sr-only">Open Sidebar</span>
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="w-64 p-0">
                        <SheetHeader>
                          <SheetTitle className="flex items-center gap-2">
                            <Link
                              href="/docs"
                              className="flex flex-row items-center gap-2"
                            >
                              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                                <GalleryVerticalEnd className="size-4" />
                              </div>
                              <div className="flex flex-col gap-0.5 leading-none">
                                <span className="font-medium">
                                  Documentation
                                </span>
                                <span className="text-muted-foreground">
                                  v1.0.0
                                </span>
                              </div>
                            </Link>
                          </SheetTitle>
                        </SheetHeader>
                        <DocSidebars session={session} />
                      </SheetContent>
                    </Sheet>
                  </div>
                  <CreateDoc session={session} />
                  <CreateCat session={session} />
                </div>
                <div className="flex items-center gap-2">
                  <ClearButton />
                  <UndoButton />
                  <RedoButton />
                  <SaveDoc session={session} />
                </div>
              </header>
            </div>

            <div className="p-4 mx-auto max-w-[var(--breakpoint-2xl)] md:p-6">
              {children}
            </div>
          </div>
        </div>
      </DocumentationCategoryProvider>
    </DocumentationProvider>
  );
}
