"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DynamicLoadingIndicator } from "../ui/loading/LoadingIndicator";

export interface TabsProps {
  options: { value: string; label: string; href?: string }[];
  isLinked?: boolean;
}

const Tabs: React.FC<TabsProps> = ({ options, isLinked = false }) => {
  const pathname = usePathname();
  const getTabClass = (value: string) =>
    pathname.split("/").pop() === value
      ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800"
      : "text-gray-500 dark:text-gray-400";

  return (
    <div className="flex items-center justify-around gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
      {options.map((option) =>
        isLinked ? (
          <Link
            key={option.value}
            href={option.href || "#"}
            className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900 dark:hover:text-white ${getTabClass(option.value)}`}
          >
            <DynamicLoadingIndicator>{option.label}</DynamicLoadingIndicator>
          </Link>
        ) : (
          <button
            key={option.value}
            className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900 dark:hover:text-white ${getTabClass(option.value)}`}
          >
            {option.label}
          </button>
        )
      )}
    </div>
  );
};

// export default Tabs;

export default Tabs;
