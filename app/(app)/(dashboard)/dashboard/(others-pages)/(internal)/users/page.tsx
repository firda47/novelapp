import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import UsersPageServerWrapper from "@/src/components/views/rules/UsersPageServerWrapper";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import { Suspense } from "react";

export default function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    sort_by?: string;
    display_name?: string;
    account_status?: string;
    role?: string;
  }>;
}) {
  return (
    <DefaultPageLayout
      pageTitle="Users"
      title="Users"
      description="View and manage All available Users on Fiksi +"
    >
      <Suspense fallback={<ListSkeleton />}>
        <UsersPageServerWrapper searchParams={searchParams} />
        {/* <UsersPageServerWrapper searchParams={searchParams} /> */}
      </Suspense>
    </DefaultPageLayout>
  );
}
