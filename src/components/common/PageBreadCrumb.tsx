"use client";
import { redirect, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface BreadcrumbProps {
  pageTitle: string;
  headerTitle?: boolean;
  redirectTO?: string;
}

const PageBreadcrumb: React.FC<BreadcrumbProps> = ({
  pageTitle,
  headerTitle = true,
  redirectTO,
}) => {
  const [canGoBack, setCanGoBack] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // history.length > 1 artinya ada halaman sebelumnya di stack
    if (typeof window !== "undefined" && window.history.length > 1) {
      setCanGoBack(true);
    }
  }, []);

  const handleBack = () => {
    if (redirectTO) {
      router.push(redirectTO);
    } else {
      if (canGoBack) {
        router.back();
      } else {
        router.push("/");
      }
    }
  };
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      {headerTitle && (
        <h2
          className="text-xl font-semibold text-gray-800 dark:text-white/90"
          x-text="pageName"
        >
          {pageTitle === "go home" ? "Home" : pageTitle}
        </h2>
      )}
      <nav>
        <ol className="flex items-center gap-1.5">
          <li>
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
            >
              {canGoBack ? "Back" : "Home"}
              <svg
                className="stroke-current"
                width="17"
                height="16"
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                  stroke=""
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </li>
          <li className="text-sm text-gray-800 dark:text-white/90">
            {pageTitle}
          </li>
        </ol>
      </nav>
    </div>
  );
};

export default PageBreadcrumb;
