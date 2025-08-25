import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SettingsSidebar } from "@/src/components/views/accounts/Sidenav";
import { SIDEBAR_ACCOUNT_LAYOUT } from "@/src/constants/seed";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Menu } from "lucide-react";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6 p-4 pb-16 md:p-10">
      {/* Desktop Header (hidden on mobile) */}
      <div className="hidden space-y-0.5 md:block">
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account settings and set e-mail preferences.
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
              <SettingsSidebar items={SIDEBAR_ACCOUNT_LAYOUT} />
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden md:block lg:w-1/5">
          <SettingsSidebar items={SIDEBAR_ACCOUNT_LAYOUT} />
        </aside>

        <div className="flex-1 lg:max-w-2xl space-y-6 lg:px-6">{children}</div>
      </div>
    </div>
  );
}
