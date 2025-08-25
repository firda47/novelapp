"use client";

import { memo, useCallback, useEffect, useState, useTransition } from "react";
import {
  Filter,
  Loader,
  Loader2,
  LogOut,
  RotateCw,
  Save,
  UserCog,
} from "lucide-react";

import Label from "../../form/Label";
import { toast } from "sonner";
import { Col } from "../../atoms/Col";
import { Button } from "@/components/ui/button";
import ContainerIcons from "../../atoms/ContainerIcon";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { UsersTable } from "../../ui/table/users-table";
import { logout } from "@/src/lib/services/server/auth-service";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UpdateUserRoleRequestSchema } from "@/src/lib/validations/user-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { UpdateUserRoleRequest } from "@/src/lib/dtos/user-dto";
import { updateUserRoles } from "@/src/lib/services/server/user-service";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import { updateUserRolesAction } from "@/src/lib/action/user-action";
import { Session } from "next-auth";
import { ConfigHeader } from "./ConfigHeader";
import UpdateUserRoleSheet from "./sheet-conf/EditUsersRole";
import { UsersPagination } from "../../ui/table/user-pagination";
import { IPagination } from "@/src/types/api";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter } from "next/navigation";
import ListSkeleton from "../../skeleton/ListSkeleton";
import { PendingProps } from "@/src/types";
interface MissionsClientProps {
  initialUsers: UserDynamicResponse[];
  session: Session;
  searchParams?: Record<string, string>;
  pagination?: IPagination;
}

export default function UsersPageClient({
  initialUsers,
  session,
  searchParams,
  pagination,
}: MissionsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [users, setUsers] = useState(initialUsers);
  const [isUpdateRoleOpen, setIsUpdateRoleOpen] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
  const [isPending, startTransition] = useTransition();

  const form = useForm<UpdateUserRoleRequest>({
    resolver: zodResolver(UpdateUserRoleRequestSchema),
    defaultValues: {
      user_ids: [],
      role: "user",
    },
  });

  const onItemClicked = useCallback(
    (
      type: "force-logout" | "role",
      payload: {
        user_id: string;
        role: string;
      }
    ) => {
      const userId = parseInt(payload.user_id, 10);
      if (isNaN(userId)) {
        toast.error("Invalid user ID");
        return;
      }
      setSelectedUserIds([userId]);
      if (type === "role") {
        form.setValue("user_ids", [userId]);
        form.setValue("role", payload.role as "user" | "admin");
        setIsUpdateRoleOpen(true);
      } else {
        toast.error("Invalid action type");
      }
    },
    [form]
  );

  const handleUpdateRole = form.handleSubmit((data) => {
    startTransition(async () => {
      const response = await updateUserRolesAction(data, session);
      if (response.status_code === 200 && response.payload.data) {
        setUsers((prev) =>
          prev.map((user) =>
            data.user_ids.includes(user?.user_id ?? 1)
              ? { ...user, role: data.role }
              : user
          )
        );
        setSelectedUserIds([]);
        setIsUpdateRoleOpen(false);
        form.reset();
        toast.success("User roles updated successfully");
      } else {
        toast.error("Failed to update roles", {
          description: response.message,
        });
      }
    });
  });
  const updateSearchParams = useCallback(
    (newParams: Record<string, string>, resetPage = false) => {
      const params = new URLSearchParams(searchParams);
      // console.log("new Params", newParams);
      Object.entries(newParams).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      if (resetPage) params.set("page", "1");

      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`);
      });
    },
    [pathname, router, searchParams]
  );
  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);
  return (
    <div className="space-y-6 mt-6">
      <UsersFilterControls
        onFilterChange={(params) => updateSearchParams(params, true)}
        searchParams={searchParams}
        isPending={isPending}
      />

      <Separator className="my-4" />
      <DisplayedUsers
        users={users}
        onPageChange={(page) => updateSearchParams({ page: page.toString() })}
        onItemClicked={onItemClicked}
        searchParams={searchParams}
        pagination={pagination}
        isPending={isPending}
      />

      <UpdateUserRoleSheet
        form={form}
        handleUpdateRole={handleUpdateRole}
        isPending={isPending}
        onOpenChange={setIsUpdateRoleOpen}
        open={isUpdateRoleOpen}
      />
    </div>
  );
}

const DisplayedUsers = memo(
  ({
    users,
    pagination,
    searchParams,
    onItemClicked,
    onPageChange,
    isPending,
  }: {
    users: UserDynamicResponse[];

    onItemClicked: (
      type: "force-logout" | "role",
      payload: {
        user_id: string;
        role: string;
      }
    ) => void;
    onPageChange: (page: number) => void;
    pagination?: IPagination;
    searchParams?: Record<string, string>;
    isPending?: boolean;
  }) => {
    const limit = parseInt(searchParams?.limit || "10");
    const currentPage = parseInt(searchParams?.page || "1");
    return (
      <>
        {users.length > 0 ? (
          <div className="space-y-4">
            <div className="border rounded-lg bg-white dark:bg-gray-800">
              {isPending ? (
                <ListSkeleton />
              ) : (
                <UsersTable data={users} onItemClicked={onItemClicked} />
              )}
            </div>

            {pagination && (
              <UsersPagination
                pagination={pagination}
                currentPage={currentPage}
                limit={limit}
                onPageChange={onPageChange}
              />
            )}
          </div>
        ) : (
          <div className="flex-1 items-center justify-center">
            <PlaceHolderEmpytList
              title="No users found"
              description="Try adjusting your search filters"
              variant="minimal"
            />
          </div>
        )}
      </>
    );
  }
);
type UsersFilterControlsProps = PendingProps & {
  searchParams?: Record<string, string>;
  onFilterChange: (params: Record<string, string>) => void;
};

export function UsersFilterControls({
  searchParams,
  onFilterChange,
  isPending,
}: UsersFilterControlsProps) {
  const form = useForm({
    defaultValues: {
      display_name: searchParams?.display_name || "",
      account_status: searchParams?.account_status || "",
      role: searchParams?.role || "",
      sort_by: searchParams?.sort_by || "created_at_desc",
    },
  });

  const handleSubmit = form.handleSubmit((values) => {
    onFilterChange({
      display_name: values.display_name,
      account_status: values.account_status,
      role: values.role,
      sort_by: values.sort_by,
    });
  });

  const handleReset = () => {
    form.reset({
      display_name: "",
      account_status: "",
      role: "",
      sort_by: "created_at_desc",
    });
    onFilterChange({
      display_name: "",
      account_status: "",
      role: "",
      sort_by: "created_at_desc",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <Label htmlFor="display_name">Search by Name</Label>
            <Input
              id="display_name"
              placeholder="Search users..."
              {...form.register("display_name")}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="account_status">Account Status</Label>
              <Select
                onValueChange={(value) =>
                  form.setValue("account_status", value)
                }
                value={form.watch("account_status") ?? "-"}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Status">All statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="role">Role</Label>
              <Select
                onValueChange={(value) => form.setValue("role", value)}
                value={form.watch("role")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Roles">All roles</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="creator">Creator</SelectItem>
                  <SelectItem value="official">Official</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="sort_by">Sort By</Label>
              <Select
                onValueChange={(value) => form.setValue("sort_by", value)}
                value={form.watch("sort_by")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created_at_desc">Newest First</SelectItem>
                  <SelectItem value="created_at">Oldest First</SelectItem>
                  <SelectItem value="coins_desc">Most Coins</SelectItem>
                  <SelectItem value="coins">Least Coins</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCw className="h-4 w-4" />
            Reset
          </Button>
          <Button type="submit" className="gap-2">
            {isPending ? (
              <Loader className="h-4 w-4 animate-spin" />
            ) : (
              <Filter className="h-4 w-4" />
            )}
            Apply Filters
          </Button>
        </div>
      </form>
    </div>
  );
}
