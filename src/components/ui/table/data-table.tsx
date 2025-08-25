"use client";

import {
  Column,
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  Row,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  DeleteIcon,
  EditIcon,
  Link2,
  MoreHorizontal,
  Pencil,
  PencilOff,
  Send,
  SortAsc,
  UserCircle2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { toast } from "sonner";
import { SubmissionStatus } from "@/src/types/novel";

import { useRouter } from "next/navigation";
import { DynamicLoadingIndicator } from "../loading/LoadingIndicator";
import Constant from "@/src/constants";
import {
  NovelDetailResponse,
  UnpublishNovelRequest,
} from "@/src/lib/dtos/novel-dto";
import { useRepositorys } from "@/src/context/RepositoryContext";
import dynamic from "next/dynamic";
import { Session } from "next-auth";
import { DropdownItem } from "../dropdown/DropdownItem";
import Input from "../../form/input/InputField";
import { LoadingToast } from "../loading/LoadingToast";
import { truncateText } from "@/src/utils/text";
import { IPagination } from "@/src/types/api";
import {
  deleteNovelAction,
  unpublishNovelAction,
} from "@/src/lib/action/novel-action";
import {
  DynamicAlertDialog,
  UnpublishAlertDialog,
  UnpublishNovelRequestSchema,
} from "../alert/UnpublishedDialog";
import Link, { useLinkStatus } from "next/link";
import { set } from "date-fns";
import { parseAppSegmentConfig } from "next/dist/build/segment-config/app/app-segment-config";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { MenuItemType } from "@/src/types";
import CopyButton from "@/components/ui/copy-button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";
import { ResponsiveButton } from "../../atoms/responsive-button";
const TimeAgoCell = dynamic(
  () => import("@/src/components/atoms/TimeAgoCell"),
  {
    ssr: false,
  }
);

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  type: MenuItemType;
  href?: string;
}

// Definisikan kolom untuk tabel
interface ColumnProps {
  onMenuClick: (novelId: number, type: MenuItemType) => Promise<void>;
  // menus: GroupingMenu[];
  user_id: number;
  displayType: "internal" | "external";
}
type MenuGroup = {
  groupLabel: string;
  items: MenuItem[];
};
type GroupingMenu = {
  label: string;
  children: MenuItem[];
};
const groupedMenus: GroupingMenu[] = [
  {
    label: "Activity",
    children: [
      {
        label: "Workspace",
        type: "edit",
        icon: <EditIcon />,
        href: `/work-space/novel/novel_id/chapter/first/edit`,
      },
      {
        label: "Attempt",
        type: "attempt",
        icon: <Send />,
        href: `/dashboard/novels/user_id/novel_id/attempt`,
      },
    ],
  },
  {
    label: "Dangerous Actions",
    children: [
      { label: "Delete Novel", type: "delete", icon: <DeleteIcon /> },
      {
        label: "Unpublish",
        type: "unpublish",
        icon: <PencilOff />,
      },
      {
        label: "Republish",
        type: "republish",
        icon: <Pencil />,
      },
    ],
  },
];

export const getColumns = ({
  user_id,
  onMenuClick,
  displayType,
}: ColumnProps): ColumnDef<NovelDetailResponse>[] =>
  [
    {
      accessorKey: "title",
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        <Button
          variant="ghost"
          className="text-xs"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Title
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        const novel = row.original;
        if (displayType === "external") {
          const userId = row.original.source_creator_id ?? "self";
          const novelId = row.original.novel_id;
          const novelTitle = row.original.title;

          return (
            <HoverCard>
              <HoverCardTrigger asChild>
                <Button
                  variant="link"
                  className="flex items-start gap-2 text-sm truncate justify-start max-w-full"
                  asChild
                >
                  <Link
                    href={`/dashboard/novels/${userId}/${novelId}/reading`}
                    className="flex items-center gap-2 max-w-full"
                  >
                    <Link2 className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {truncateText(novelTitle, 12) || "-"}
                    </span>
                  </Link>
                </Button>
              </HoverCardTrigger>

              <HoverCardContent className="w-80 p-4 rounded-xl shadow-md bg-background border">
                <div className="space-y-2 text-sm">
                  <div className="font-semibold text-foreground">
                    External Novel
                  </div>
                  <p className="text-muted-foreground">
                    This novel is published by{" "}
                    {novel.pen_name ?? "Another Creator"}. You can choose to
                    read it or view the creator’s profile.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-3">
                    {/* Read Novel */}
                    <Badge
                      asChild
                      className="cursor-pointer px-3 py-1 text-xs sm:text-sm"
                      variant="default"
                    >
                      <Link
                        href={`/dashboard/novels/${userId}/${novelId}/reading`}
                      >
                        <DynamicLoadingIndicator>
                          <Link2 className="inline mr-1 h-4 w-4" />
                        </DynamicLoadingIndicator>
                        Read Novel
                      </Link>
                    </Badge>

                    {/* View Portfolio */}
                    <Badge
                      asChild
                      className="cursor-pointer px-3 py-1 text-xs sm:text-sm"
                      variant="secondary"
                    >
                      <Link href={`/dashboard/novels/${userId}/portfolio`}>
                        <DynamicLoadingIndicator>
                          <UserCircle2 className="inline mr-1 h-4 w-4" />
                        </DynamicLoadingIndicator>
                        View Creator
                      </Link>
                    </Badge>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          );
        }
        return (
          <div className="text-sm">{truncateText(novel.title, 12) || "-"}</div>
        );
      },
    },
    {
      accessorKey: "created_at",
      /**
       * Renders a button with "Created" label and an arrow icon.
       * The button is used to sort the table by the "created_at" column.
       * When the button is clicked, it will toggle the sorting order of the column.
       * The button is rendered as a ghost button.
       */
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        <Button
          variant="ghost"
          className="text-xs"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Created
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        return <TimeAgoCell date={row.original.created_at} />;
      },
      sortingFn: (
        rowA: Row<NovelDetailResponse>,
        rowB: Row<NovelDetailResponse>,
        columnId: string
      ) => {
        const valueA = rowA.getValue<string>(columnId);
        const valueB = rowB.getValue<string>(columnId);
        const dateA = new Date(valueA).getTime();
        const dateB = new Date(valueB).getTime();
        return dateA - dateB; // Ascending order
      },
    },
    {
      accessorKey: "submission_status",
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        <Button
          variant="ghost"
          className="text-xs"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      filterFn: "equals",
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        // const status = row.getValue("submission_status") as SubmissionStatus;
        const status = row.original.submission_status as SubmissionStatus;
        return (
          <button className="flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${Constant.statusColorMap[status]}`}
            />
            <div>
              <p>{Constant.statusMap[status]}</p>
            </div>
          </button>
        );
      },
      sortingFn: (
        rowA: Row<NovelDetailResponse>,
        rowB: Row<NovelDetailResponse>,
        columnId: string
      ) => {
        const valueA = rowA.getValue<number>(columnId);
        const valueB = rowB.getValue<number>(columnId);

        return valueA - valueB; // Ascending order
      },
    },
    {
      accessorKey: "is_published_to_app",
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        <Button
          variant="ghost"
          className="text-xs"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          App Publish Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      // filterFn: "equals",
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        const published = row.original.is_published_to_app as boolean;
        const status = row.original.submission_status as SubmissionStatus;

        const label = published
          ? "Published"
          : status === "approved"
            ? "Pending Publish"
            : "Not Published";

        const description = published
          ? "This novel is live on the app."
          : status === "approved"
            ? "Approved but not yet published to app."
            : "Still in review or rejected.";

        return (
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  `h-2 w-2 rounded-full `,
                  published
                    ? "bg-green-500"
                    : status === "approved"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                )}
              />
              <p className="font-medium truncate text-xs">{label}</p>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {description}
            </p>
          </div>
        );
      },
      sortingFn: (
        rowA: Row<NovelDetailResponse>,
        rowB: Row<NovelDetailResponse>,
        columnId: string
      ) => {
        const valueA = rowA.getValue<boolean>(columnId)
          ? "published"
          : "not published";
        const valueB = rowB.getValue<boolean>(columnId)
          ? "not published"
          : "published";
        const dateA = new Date(valueA).getTime();
        const dateB = new Date(valueB).getTime();
        return dateA - dateB; // Ascending order
      },
    },

    {
      accessorKey: "total_words",
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        <ResponsiveButton
          variant="ghost"
          //   onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          icon={<ArrowUpDown className="ml-2 h-4 w-4" />}
          hoverContent={
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">
                Currently Published Total Words on of all chapters
              </h4>
              <p className="text-sm">
                Total Words maybe have a different with all of count on Draft
                chapter's if already published
              </p>
            </div>
          }
        >
          Total Words
        </ResponsiveButton>
      ),

      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        return (
          <div className="text-right font-medium">
            {row.original.total_words}
          </div>
        );
      },
    },
    {
      accessorKey: "total_chapters",
      header: ({
        column,
      }: {
        column: Column<NovelDetailResponse, unknown>;
      }) => (
        // <Button
        //   variant="ghost"
        //   className="text-xs"
        //   onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        // >
        //   Total Chapters
        //   <ArrowUpDown className="ml-2 h-4 w-4" />
        // </Button>

        <ResponsiveButton
          variant="ghost"
          //   onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          icon={<ArrowUpDown className="ml-2 h-4 w-4" />}
          hoverContent={
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">
                Currently Published Chapters
              </h4>
              <p className="text-sm">
                chapters maybe have a different with all of count on Draft
                chapter's if already published
              </p>
            </div>
          }
        >
          Total Chapters
        </ResponsiveButton>
      ),
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        return (
          <div className="text-right font-medium">
            {row.original.total_chapters}
          </div>
        );
      },

      sortingFn: (
        rowA: Row<NovelDetailResponse>,
        rowB: Row<NovelDetailResponse>,
        columnId: string
      ) => {
        const valueA = rowA.getValue<number>(columnId);
        const valueB = rowB.getValue<number>(columnId);

        return valueA - valueB; // Ascending order
      },
    },

    {
      id: "actions",
      cell: ({ row }: { row: Row<NovelDetailResponse> }) => {
        const novelId = row.original.novel_id;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <div className="flex items-center text-md gap-2">
                  Copy novel ID
                  <CopyButton
                    value={`https://studio.fiksiplus.com/dashboard/novels/${user_id}/${novelId}/reading`}
                  />
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />

              {groupedMenus.map((group) => (
                <DropdownMenuSub key={group.label}>
                  <DropdownMenuSubTrigger>{group.label}</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      {group.children.map((item) => {
                        if (
                          item.type === "unpublish" &&
                          !row.original.is_published_to_app
                        ) {
                          return null;
                        }

                        if (
                          item.type === "republish" &&
                          row.original.submission_status === "approved" &&
                          row.original.is_published_to_app
                        ) {
                          return null;
                        }

                        if (
                          displayType === "external" &&
                          (item.type === "delete" || item.type === "edit")
                        ) {
                          return null;
                        }

                        const href = item.href
                          ?.replace("novel_id", novelId.toString())
                          .replace("user_id", user_id.toString());

                        return item.href ? (
                          <DropdownMenuItem asChild key={item.type}>
                            <Link
                              href={href!}
                              className="flex items-center gap-2"
                            >
                              <DynamicLoadingIndicator>
                                <span className="h-4 w-4">{item.icon}</span>
                              </DynamicLoadingIndicator>
                              {item.label}
                            </Link>
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem
                            key={item.type}
                            onClick={() => onMenuClick(novelId, item.type)}
                          >
                            <span className="mr-2 h-4 w-4">{item.icon}</span>
                            {item.label}
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ].filter(Boolean) as ColumnDef<NovelDetailResponse>[];

interface DataTableProps {
  data: NovelDetailResponse[];
  displayType: "internal" | "external";
  session: Session;
}

export const DataTable = memo(
  ({ data: initialData, session, displayType }: DataTableProps) => {
    const router = useRouter();
    const { removeRepository, setRepositorys } = useRepositorys();
    const [isPending, startTransition] = useTransition();
    const [unpublished, setUnpublished] = useState<{
      novel_id: number;
      action: "unpublish" | "republish";
    } | null>(null);

    const [currentNovelID, setCurrentNovelID] = useState<{
      novel_id: number;
      type: MenuItemType;
    } | null>(null);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
      {}
    );

    const [rowSelection, setRowSelection] = useState({});
    // const [tableState, setTableState] = useState({});

    const handleDeleted = useCallback(
      (params: { novel_id: number; type: MenuItemType }) => {
        if (!params) return toast.error("Failed to delete novel");

        if (params.type !== "delete") return;

        const novelId = params.novel_id;
        startTransition(async () => {
          try {
            const resp = await deleteNovelAction(novelId, session);
            // console.log("🚀 ~ startTransition ~ resp:", resp);
            if (resp.status === "success") {
              startTransition(() => {
                removeRepository(novelId);
                toast.success("Novel deleted successfully");
              });
            } else {
              console.error("Failed to delete novel:", resp.message);
              toast.error(`Failed to delete novel: ${resp.message}`);
            }
          } catch (error) {
            const errorMessage =
              error instanceof Error ? error.message : "Unexpected error";
            console.error("Error in handleDeleted:", error);
            toast.error(`Failed to perform action: ${errorMessage}`);
          }
        });
      },
      [session?.accessToken, removeRepository]
    );

    const handleMenuClick = useCallback(
      async (novelId: number, type: MenuItemType) => {
        try {
          switch (type) {
            case "edit":
              break;
            case "archive":
              toast.success("Novel archived");
              break;
            case "unarchive":
              toast.success("Novel unarchived");
              break;
            case "delete":
              setCurrentNovelID({ novel_id: novelId, type });
              break;
            case "attempt":
              break;
            case "unpublish":
              setUnpublished({ novel_id: novelId, action: type });

              break;
            case "republish":
              setUnpublished({ novel_id: novelId, action: type });
              break;
            case "continuing_chapter":
              setCurrentNovelID({ novel_id: novelId, type });
              break;
            default:
              toast.error("Unknown action");
              break;
          }
        } catch (error: any) {
          toast.error(`Failed to perform action: ${error.message}`);
        }
      },
      [router, session?.user.user_id, handleDeleted]
    );

    const columns = useMemo(
      () =>
        getColumns({
          onMenuClick: handleMenuClick,
          user_id: session.user.user_id!,
          displayType: displayType,
        }),
      [handleMenuClick]
    );

    const table = useReactTable({
      data: initialData ?? [],
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      onRowSelectionChange: setRowSelection,
      onColumnVisibilityChange: setColumnVisibility,
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
      },
      autoResetPageIndex: true,
      pageCount: 10,
    });

    const onDialogClose = useCallback(() => {
      setUnpublished(null);
    }, []);
    const onDeleteDialogClode = useCallback(() => {
      setCurrentNovelID(null);
    }, []);

    const onDynamicSubmitted = useCallback(
      (params: { novel_id: number; type: MenuItemType }) => {
        if (params.type === "delete") {
          return handleDeleted(params);
        } else if (params.type === "continuing_chapter") {
          setUnpublished({ novel_id: params.novel_id, action: "unpublish" });
        }
      },
      []
    );

    const onUnpublised = useCallback(
      (
        params: {
          novel_id: number;
          action: "unpublish" | "republish";
        },
        values: z.infer<typeof UnpublishNovelRequestSchema>
      ) => {
        if (!params.novel_id) return toast.error("NOVEL ID IS MISSING");

        startTransition(async () => {
          try {
            const response = await unpublishNovelAction(
              {
                novel_id: params.novel_id,
                action: params.action,
                type: "novel",
                reason: values.reason,
              },
              session
            );
            // console.log("🚀 ~ startTransition ~ response:", response);

            startTransition(() => {
              if (response.status === "success") {
                if (response.payload.data?.status === "processed_unpublished") {
                  setRepositorys((prev: NovelDetailResponse[]) => {
                    return prev.map((repo: NovelDetailResponse) => {
                      if (repo.novel_id === params.novel_id) {
                        return {
                          ...repo,
                          is_published_to_app: false,
                        };
                      }
                      return repo;
                    });
                  });

                  toast.success(
                    "Novel unpublished successfully, you cant make any changes"
                  );
                } else if (
                  response.payload.data?.status === "pending_unpublished"
                ) {
                  toast.success(
                    "Novel unpublished waiting for approval, cause your novel has been pruchased by another user"
                  );
                } else if (
                  response.payload.data?.status === "republished_unpublished"
                ) {
                  toast.success("Novel republished successfully");
                  setRepositorys((prev: NovelDetailResponse[]) => {
                    return prev.map((repo: NovelDetailResponse) => {
                      if (repo.novel_id === params.novel_id) {
                        return {
                          ...repo,
                          is_published_to_app: true,
                        };
                      }
                      return repo;
                    });
                  });
                }
              } else {
                toast.error(`${response.message}`);
              }
            });
          } catch (err: any) {
            toast.error(`${err.message}`);
          } finally {
            setUnpublished(null);
          }
        });
      },
      []
    );

    useEffect(() => {
      if (isPending) {
        toast.custom((t) => (
          <LoadingToast
            title={"Processing..."}
            description={"may take some time"}
          />
        ));
      }
    }, [isPending]);
    return (
      <div className=" flex flex-col w-full h-full space-y-2 min-h-screen  mx-auto ">
        <div className="flex flex-row items-center justify-between">
          <Input
            placeholder="Filter Novel Title ..."
            value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("title")?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Columns <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="space-y-0.5">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="rounded-md border flex-1">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <UnpublishAlertDialog
          params={unpublished}
          isOpen={unpublished !== null}
          onOpenChange={onDialogClose}
          onSubmit={onUnpublised}
          isPending={isPending}
        />
        <DynamicAlertDialog
          isOpen={currentNovelID !== null}
          onOpenChange={onDeleteDialogClode}
          onSubmit={onDynamicSubmitted}
          params={currentNovelID}
        />
      </div>
    );
  }
);
