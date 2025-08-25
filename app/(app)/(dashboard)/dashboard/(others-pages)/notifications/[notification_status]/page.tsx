import PageBreadcrumb from "@/src/components/common/PageBreadCrumb";
import { NotificationCardSkeleton } from "@/src/components/skeleton/NotificationSkeleton";
import { DynamicLoadingIndicator } from "@/src/components/ui/loading/LoadingIndicator";
import NotificationServerWrapper from "@/src/components/views/notification/NotificationServerWrapper";
import { Metadata } from "next";
import React, { Suspense } from "react";

export const metadata: Metadata = {
  title: "Fiksi + Notifications Page ",
  description: "This is Fiksi + Notifications Page ",
};

export default function NotificationsPage({
  params,
}: {
  params: Promise<{ notification_status: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <NotificationCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      <NotificationServerWrapper params={params} />
    </Suspense>
  );
}
