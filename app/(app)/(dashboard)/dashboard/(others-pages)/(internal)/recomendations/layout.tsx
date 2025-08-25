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
            Novel Preferences Receomendation
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            View and Manage all available Novel Preferences on Fiksi +, Please
            be careful when making changes., because it will affect all users on
            their apps
          </p>
          <div className="items-center justify-center mt-5">
            <Tabs
              options={[
                {
                  label: "Indonesian",
                  value: "id",
                  href: `/dashboard/recomendations/id`,
                },
                {
                  label: "English",
                  value: "en",
                  href: `/dashboard/recomendations/en`,
                },
              ]}
              isLinked
            />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
