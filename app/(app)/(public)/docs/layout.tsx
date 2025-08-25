import * as React from "react";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import {
  getAllCategories,
  getDocumentationTree,
} from "@/src/lib/services/server/doc-service";
import { FileText, Menu, Search } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DocsNavs } from "@/src/components/views/docs/DocsNav";

interface DocsLayoutProps {
  children: React.ReactNode;
}

// export default async function DocsLayout({ children }: DocsLayoutProps) {
//   return (
//     <div className="flex min-h-screen">
//       {/* <div className="container-wrapper"> */}
//       <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
//         <aside className="border-grid fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 border-r md:sticky md:block">
//           <div className="no-scrollbar h-full overflow-auto py-6 pr-4 lg:py-8">
//             <React.Suspense
//               fallback={
//                 <SidebarMenu>
//                   {Array.from({ length: 5 }).map((_, index) => (
//                     <SidebarMenuItem key={index}>
//                       <SidebarMenuSkeleton showIcon />
//                     </SidebarMenuItem>
//                   ))}
//                 </SidebarMenu>
//               }
//             >
//               <DocsLayoutServerWrapper />
//             </React.Suspense>
//           </div>
//         </aside>
//         {children}
//       </div>
//     </div>
//   );
// }

// async function DocsLayoutServerWrapper() {
//   const [respDocTree, respDocCat] = await Promise.all([
//     getDocumentationTree(),
//     getAllCategories(),
//   ]);

//   if (respDocTree.status_code !== 200) {
//     return (
//       <ErrorComponent
//         error={respDocTree.payload.errors[0]}
//         title={respDocTree.message}
//       />
//     );
//   }
//   if (respDocCat.status_code !== 200) {
//     return (
//       <ErrorComponent
//         error={respDocCat.payload.errors[0]}
//         title={respDocCat.message}
//       />
//     );
//   }

//   const documents = respDocTree.payload.data ?? [];

//   return (
//     <DocsNavs
//       documents={documents}
//       categories={respDocCat.payload.data ?? []}
//     />
//   );
// }

export default async function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 lg:hidden">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <FileText className="h-6 w-6" />
            <span>Docs</span>
          </Link>
        </nav>

        {/* Mobile Sidebar Toggle */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col p-0">
            <SheetHeader className="p-4 border-b">
              <SheetTitle className="text-left">Documentation</SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-auto">
              <React.Suspense fallback={<SidebarSkeleton />}>
                <DocsLayoutServerWrapper />
              </React.Suspense>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <div className="ml-auto flex-1 sm:flex-initial">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search documentation..."
                className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden border-r md:block md:w-[220px] lg:w-[240px]">
          {/* <div className="flex h-full flex-col ">

          </div> */}
          <div className="flex-1 overflow-auto">
            <React.Suspense fallback={<SidebarSkeleton />}>
              <DocsLayoutServerWrapper />
            </React.Suspense>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

function SidebarSkeleton() {
  return (
    <div className="space-y-2 p-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-8 w-full animate-pulse rounded bg-muted" />
      ))}
    </div>
  );
}

async function DocsLayoutServerWrapper() {
  const [respDocTree, respDocCat] = await Promise.all([
    getDocumentationTree(),
    getAllCategories(),
  ]);

  if (respDocTree.status_code !== 200 || respDocCat.status_code !== 200) {
    return (
      <ErrorComponent
        title="Something went wrong"
        error={respDocTree.payload.errors[0]}
      />
    );
  }

  return (
    <DocsNavs
      documents={respDocTree.payload.data ?? []}
      categories={respDocCat.payload.data ?? []}
    />
  );
}
