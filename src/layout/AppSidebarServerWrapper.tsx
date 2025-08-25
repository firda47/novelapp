import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import AppSidebar from "./AppSidebar";
import { NAV_ROOT_ITEMS } from "../constants/seed";
import WorkSpaceWidget from "./WorkSpaceWidget";
import { MODE } from "../lib/config/config";

export default async function AppSidebarServerWrapper({}: {}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <div />;
  }
  const role = session.user.role;

  const filteredNavItems = NAV_ROOT_ITEMS.filter((item) => {
    if (item.path === "/dashboard/novels/userID/repository") {
      return session?.user?.role === "user" || session.user.role === "creator";
    }
    if (item.path?.includes("storages")) {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }
    if (item.path?.includes("missions")) {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }

    if (item.name === "Rules") {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }
    if (item.name === "Documentations") {
      return MODE !== "supabase" && role !== "user" && role !== "creator";
    }

    return true;
  });

  return (
    <AppSidebar navigations={filteredNavItems}>
      <WorkSpaceWidget />
    </AppSidebar>
  );
}
