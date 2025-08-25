"use server";

import Tabs from "@/src/components/atoms/Tabs";
import PageBreadcrumb from "@/src/components/common/PageBreadCrumb";
import TabsSkeleton from "@/src/components/skeleton/TabsSkeleton";
import NotificationHeader from "@/src/components/views/notification/NotificationHeader";

import { Suspense } from "react";
const NAV_ROUTE = [
  {
    label: "Unread",
    href: `/dashboard/notifications/unread`,
    value: "unread",
  },
  {
    label: "Read",
    href: `/dashboard/notifications/read`,
    value: "read",
  },
];
export default async function NotificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="min-h-screen rounded-2xl space-y-2 border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[710px] text-center">
          <div className="items-center justify-center mt-5">
            <NotificationHeader />
            <Suspense fallback={<TabsSkeleton totalTabs={2} />}>
              <Tabs options={NAV_ROUTE} isLinked />
            </Suspense>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
