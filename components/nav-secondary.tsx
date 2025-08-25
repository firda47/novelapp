"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuAction,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import { Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIDEBAR_ACCOUNT_LAYOUT } from "@/src/constants/seed";
import { DynamicLoadingIndicator } from "@/src/components/ui/loading/LoadingIndicator";
import { Fragment } from "react";

export function NavSecondary() {
  const pathname = usePathname();
  const isActiveGroup = SIDEBAR_ACCOUNT_LAYOUT.some(
    (item) => pathname === item.path
  );

  return (
    <SidebarGroup className="mt-auto">
      <SidebarGroupLabel>Account</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <Collapsible asChild defaultOpen={isActiveGroup}>
            <SidebarMenuItem>
              {/* Main menu button */}
              <SidebarMenuButton asChild tooltip="Settings">
                <span>Settings</span>
              </SidebarMenuButton>

              {/* Toggle action (Chevron) */}
              <CollapsibleTrigger asChild>
                <SidebarMenuAction className="data-[state=open]:rotate-90">
                  <ChevronRight />
                  <span className="sr-only">Toggle</span>
                </SidebarMenuAction>
              </CollapsibleTrigger>

              {/* Submenu content */}
              <CollapsibleContent>
                <SidebarMenuSub>
                  {SIDEBAR_ACCOUNT_LAYOUT.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.name}>
                      <SidebarMenuSubButton asChild>
                        <Link href={subItem.path!}>
                          <>
                            <span>{subItem.name}</span>
                            <DynamicLoadingIndicator />
                          </>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
