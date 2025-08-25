import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getUsers } from "@/src/lib/services/server/user-service";
import UsersPageClient from "./UsersPageClient";
import { newUserRepository } from "@/src/lib/repository/user-repository";
import { cookies } from "next/headers";
import { UserQueryFilter } from "@/src/lib/dtos/user-dto";
import { IPagination } from "@/src/types/api";

export default async function UsersPageServerWrapper({
  searchParams,
}: {
  searchParams?: Promise<{
    page?: string;
    limit?: string;
    sort_by?: any;
    display_name?: string;
    account_status?: string;
    role?: string;
  }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    searchParams,
    getServerSession(authOptions),
  ]);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  const isUserOrCreator =
    session?.user?.role === "user" || session?.user?.role === "creator";
  if (isUserOrCreator) {
    return (
      <ErrorComponent
        error={"Unauthorize"}
        title={"doe'st noth have an acces"}
      />
    );
  }

  // Parse query params with defaults
  const page = resolvedParams?.page ? parseInt(resolvedParams.page) : 1;
  const limit = resolvedParams?.limit ? parseInt(resolvedParams.limit) : 10;
  const sort_by = resolvedParams?.sort_by || "created_at_desc";

  // Build filters array
  const filters: UserQueryFilter[] = [];
  if (resolvedParams?.display_name) {
    filters.push({
      field: "display_name",
      op: "contains",
      value: resolvedParams.display_name,
    });
  }
  if (resolvedParams?.account_status) {
    filters.push({
      field: "account_status",
      op: "equal",
      value: resolvedParams.account_status,
    });
  }
  if (resolvedParams?.role) {
    filters.push({
      field: "role",
      op: "equal",
      value: resolvedParams.role,
    });
  }

  const repo = newUserRepository();
  const response = await repo.getUsers(cookies(), session, {
    page,
    limit,
    sort_by,
    filters,
    fields: [
      "account_status",
      "user_id",
      "display_name",
      "email",
      "created_at",
      "photo_url",
      "role",
      "coins",
      "updated_at",
    ],
  });

  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }
  return (
    <UsersPageClient
      initialUsers={response.payload.data || []}
      pagination={response.payload.pagination as IPagination}
      session={session}
      searchParams={resolvedParams || {}}
    />
  );
}
