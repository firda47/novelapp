import { NAV_ROOT_ITEMS } from "@/src/constants/seed";
import AppSidebar from "@/src/layout/AppSidebar";

export default async function DocsClientSidebarServerWrapper({}: {}) {
  // const session = await getServerSession(authOptions);

  // if (!session) {
  //   return <div />;
  // }

  return <AppSidebar navigations={NAV_ROOT_ITEMS} sidebarID="docs" />;
}
