import Tabs from "@/src/components/atoms/Tabs";
import PageBreadcrumb from "@/src/components/common/PageBreadCrumb";
import TabsSkeleton from "@/src/components/skeleton/TabsSkeleton";
import { getSession } from "next-auth/react";
import { Suspense } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            Novel Submission Status
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            View the current status of your submitted novels, including those
            under review, approved, or rejected. Keep track of your submissions
            and their progress here.
          </p>
          <div className="items-center justify-center mt-5">
            <Suspense fallback={<TabsSkeleton totalTabs={3} />}>
              <NavigateControl />
            </Suspense>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

async function NavigateControl() {
  const NAV_ROUTE = [
    {
      label: "In Review",
      href: `/dashboard/novels/status/in_review`,
      value: "in_review",
    },
    {
      label: "Approved",
      href: `/dashboard/novels/status/approved`,
      value: "approved",
    },
    {
      label: "Rejected",
      href: `/dashboard/novels/status/rejected`,
      value: "rejected",
    },
  ];

  return (
    <>
      <Tabs options={NAV_ROUTE} isLinked />
    </>
  );
}
