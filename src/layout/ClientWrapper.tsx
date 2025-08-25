"use client";

import { signOut, useSession } from "next-auth/react";
import ErrorComponent from "../components/atoms/ErrorComponent";
import LoadingIndicator from "../components/ui/loading/LoadingIndicator";
import { redirect, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ClientWrapper({
  children,
  loadingComponent,
}: {
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
}) {
  const { data, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (data?.error === "RefreshAccessTokenError") {
      signOut();
      router.push("/signin");
    }
  }, [data?.error, router]);

  if (status === "loading") {
    return (
      loadingComponent || (
        <div className="flex items-center justify-center h-screen">
          <LoadingIndicator />
        </div>
      )
    );
  }

  return <>{children}</>;
}
