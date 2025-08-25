import React from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import { cn } from "@/lib/utils";

interface DefaultPageLayoutProps {
  pageTitle: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function DefaultPageLayout({
  pageTitle,
  title,
  description,
  children,
  className,
}: DefaultPageLayoutProps) {
  return (
    <div>
      {/* <PageBreadcrumb pageTitle={pageTitle} /> */}
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className={cn("mx-auto w-full  text-center", className)}>
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </div>
  );
}
