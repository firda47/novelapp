import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { DOCS_INTERNAL_ROUTES, NAV_ROOT_ITEMS } from "@/src/constants/seed";
import AppSidebar from "@/src/layout/AppSidebar";
import WorkSpaceWidget from "@/src/layout/WorkSpaceWidget";
import { AlertCircleIcon } from "lucide-react";
import { getServerSession } from "next-auth";

export default async function DocsInternalSidebarServerWrapper({}: {}) {
  // const session = await getServerSession(authOptions);

  // if (!session) {
  //   return <div />;
  // }

  return (
    <AppSidebar navigations={DOCS_INTERNAL_ROUTES} sidebarID="docs">
      <WorkSpaceWidget />
    </AppSidebar>
  );
}
