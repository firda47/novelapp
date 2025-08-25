"use client";
import { Button } from "@/components/ui/button";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

import { DynamicLoadingIndicator } from "@/src/components/ui/loading/LoadingIndicator";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@radix-ui/react-collapsible";
import { ChevronRight, Mail, PlusCircleIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: any;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => {
            const isGroupActive = item.items?.some(
              (sub) => sub.url === pathname
            );

            if (item.items?.length) {
              return (
                <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={isGroupActive}
                >
                  <SidebarMenuItem>
                    {/* Tombol utama */}
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <Link href={item.url}>
                        {/* <DynamicLoadingIndicator>
                        {item.icon}
                      </DynamicLoadingIndicator> */}
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>

                    {/* Toggle panah */}
                    <CollapsibleTrigger asChild>
                      <SidebarMenuAction className="data-[state=open]:rotate-90">
                        <ChevronRight />
                        <span className="sr-only">Toggle</span>
                      </SidebarMenuAction>
                    </CollapsibleTrigger>

                    {/* Submenu */}
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((sub) => {
                          const isActive = pathname === sub.url;

                          return (
                            <SidebarMenuSubItem key={sub.title}>
                              <SidebarMenuSubButton
                                asChild
                                className={cn(
                                  isActive &&
                                    "bg-muted text-foreground hover:bg-muted"
                                )}
                              >
                                <Link href={sub.url}>
                                  <span className="truncate">{sub.title}</span>
                                  <DynamicLoadingIndicator />
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            }

            // Jika tidak punya submenu
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title}>
                  <Link href={item.url}>
                    <DynamicLoadingIndicator>
                      {item.icon}
                    </DynamicLoadingIndicator>
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
