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

export default function ShortNovelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DefaultPageLayout
      pageTitle="Short Novels"
      title="Short Novels"
      description="Each Short Novels is a collection of short stories, and leaderboard is based on total words."
    >
      {/* <div className="flex md:hidden justify-end items-end">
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
              items={Constant.SHORT_NOVEL_ROUTES.map((item) => {
                return {
                  name: item.label,
                  path: item.href,
                  icon: null,
                } as NavItem;
              })}
            />
          </SheetContent>
        </Sheet>
      </div> */}
      <div className="flex flex-col space-y-4">
        <div className="block">
          <Suspense fallback={<TabsSkeleton totalTabs={2} />}>
            <Tabs options={Constant.SHORT_NOVEL_ROUTES} isLinked />
          </Suspense>
        </div>
        {children}
      </div>
    </DefaultPageLayout>
  );
}
