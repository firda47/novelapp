"use client";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function BackPrevPage() {
  const router = useRouter();
  const isSigninPage = usePathname() === "/signin";

  return (
    <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
      <button
        onClick={() => {
          if (isSigninPage) {
            router.push("/"); // Navigasi ke halaman utama
          } else {
            router.back(); // Kembali ke halaman sebelumnya
          }
        }}
        className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
      >
        <ChevronLeftIcon className="w-4 h-4 mr-1" />
        Back to Prev Page
      </button>
    </div>
  );
}
