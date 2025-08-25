import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Tabs from "@/src/components/atoms/Tabs";
import TabsSkeleton from "@/src/components/skeleton/TabsSkeleton";
import { SettingsSidebar } from "@/src/components/views/accounts/Sidenav";
import Constant from "@/src/constants";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import { NavItem } from "@/src/types";
import { Menu } from "lucide-react";
import { Suspense } from "react";

export default function GenreConfigLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DefaultPageLayout
      pageTitle="Genre Configuration"
      title="Genre Configuration"
      description="Each Genre Configuration  will be applied within the Fiksi+ Mobile application. Please be careful when modifying the configuration."
    >
      <div className="flex md:hidden justify-end items-end">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle sidebar</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-4">
            <SheetTitle>
              <span className="font-semibold text-base">Settings</span>
            </SheetTitle>
            <SettingsSidebar
              items={Constant.GENRE_CONFIG_ROUTES.map((item) => {
                return {
                  name: item.label,
                  path: item.href,
                  icon: null,
                } as NavItem;
              })}
            />
          </SheetContent>
        </Sheet>
      </div>
      <div className="hidden space-y-0.5 md:block">
        <Suspense fallback={<TabsSkeleton totalTabs={2} />}>
          <Tabs options={Constant.GENRE_CONFIG_ROUTES} isLinked />
        </Suspense>
      </div>
      {children}
    </DefaultPageLayout>
  );
}
