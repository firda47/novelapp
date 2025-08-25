import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NavDocuments } from "@/components/nav-documents";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ITEMS_LAYOUT } from "@/src/constants/seed";
import { LucideMenuSquare } from "lucide-react";
import { getServerSession } from "next-auth";
import Link from "next/link";
import LogoAvatar from "../atoms/LogoAvatar";
import { MODE } from "@/src/lib/config/config";

export default async function SidebarServerWrapper() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <div />;
  }

  const role = session.user.role;

  // Filter per bagian:
  const filteredNavMain = ITEMS_LAYOUT.navMain.filter((item) => {
    if (item.title === "Repository") {
      return role !== "official" && role !== "admin";
    }
    if (item.url?.includes("storages")) {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }
    if (item.title === "Documentations") {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }
    return true;
  });

  return (
    <>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href={"/dashboard/"}>
                <LogoAvatar />
                <span className="text-base font-semibold">Fiksi +</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={filteredNavMain} />

        {role === "official" ||
          (role === "admin" && <NavMain items={ITEMS_LAYOUT.navAdmin} />)}
        {<NavSecondary />}
      </SidebarContent>

      <SidebarFooter>
        <NavUser session={session} />
      </SidebarFooter>
    </>
  );
}
