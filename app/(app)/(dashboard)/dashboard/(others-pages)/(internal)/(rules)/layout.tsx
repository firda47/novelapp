import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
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
import { MenuItemType, NavItem } from "@/src/types";
import { Link, Menu } from "lucide-react";
import { Fragment, Suspense } from "react";

export default function RulesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Fragment>
      <div className="space-y-6 p-4 pb-16 md:p-10">
        {/* Desktop Header (hidden on mobile) */}
        <div className="hidden space-y-0.5 md:block">
          <h2 className="text-2xl font-bold tracking-tight">
            Appliation Configuration Rules
          </h2>
          <p className="text-muted-foreground">
            Each Application Config and Mission rule will be applied within the
            Fiksi+ Mobile application. Please be careful when modifying the
            configuration.
          </p>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          {/* Mobile Sidebar Trigger */}
          <div className="md:hidden">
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
                  items={Constant.NAV_RULES_ROUTE.map((item) => {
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

          {/* Desktop Sidebar */}
          <aside className="hidden md:block lg:w-1/5">
            <SettingsSidebar
              items={Constant.NAV_RULES_ROUTE.map((item) => {
                return {
                  name: item.label,
                  path: item.href,
                  icon: null,
                } as NavItem;
              })}
            />
          </aside>

          <div className="flex-1 lg:max-w-4xl space-y-6 lg:px-6">
            {children}
          </div>
        </div>
      </div>
    </Fragment>
  );
}
