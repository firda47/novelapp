import * as React from "react";

import { Sidebar } from "@/components/ui/sidebar";

import SidebarSkeleton from "@/src/components/skeleton/SidebarSkeleton";
import SidebarServerWrapper from "@/src/components/sidebar/SidebarServerWrapper";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <React.Suspense fallback={<SidebarSkeleton />}>
        <SidebarServerWrapper />
      </React.Suspense>
    </Sidebar>
  );
}
