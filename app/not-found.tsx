import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import GridShape from "@/src/components/common/GridShape";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-hidden z-1">
      <div className="flex-1">
        <ErrorComponent
          error={{
            message: "The page you are looking for is not found",
            name: "404 - Page Not Found",
            cause: "Page Not Found",
          }}
          title="Page Not Found"
        />
      </div>
      {/* <!-- Footer --> */}
      <p className="absolute text-sm text-center text-gray-500 -translate-x-1/2 bottom-6 left-1/2 dark:text-gray-400">
        &copy; {new Date().getFullYear()} - Web Creator Novel
      </p>
    </div>
  );
}
