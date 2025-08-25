"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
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
import { memo, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowUpDown,
  ChevronDown,
  DeleteIcon,
  EditIcon,
  Link2,
  Pencil,
  PencilOff,
  Send,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { DynamicLoadingIndicator } from "../loading/LoadingIndicator";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import dynamic from "next/dynamic";
import Input from "../../form/input/InputField";
import Link from "next/link";
import { MenuItemType } from "@/src/types";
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

export const getColumns = (): ColumnDef<NovelDetailResponse>[] => [
  {
    accessorKey: "title",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="text-xs"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Title
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      // const status = row.getValue("submission_status") as SubmissionStatus;
      const novelTitle = row.getValue("title") as string;
      return (
        <Button
          className="flex items-start gap-2 text-sm truncate justify-start"
          asChild
          variant={"link"}
        >
          <Link
            className="flex items-start gap-2"
            href={`/dashboard/novels/${row.original.source_creator_id ?? "self"}/${row.original.novel_id}/reading`}
          >
            <DynamicLoadingIndicator>
              <Link2 className="mr-2 h-4 w-4" />
            </DynamicLoadingIndicator>

            {novelTitle}
          </Link>
        </Button>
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
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="text-xs"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Created
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      return <TimeAgoCell date={row.original.created_at} />;
    },
    sortingFn: (rowA, rowB, columnId) => {
      const valueA = rowA.getValue<string>(columnId);
      const valueB = rowB.getValue<string>(columnId);
      const dateA = new Date(valueA).getTime();
      const dateB = new Date(valueB).getTime();
      return dateA - dateB; // Ascending order
    },
  },

  {
    accessorKey: "total_words",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="text-xs"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Total Words
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),

    cell: ({ row }) => {
      return (
        <div className="text-right font-medium">{row.original.total_words}</div>
      );
    },
  },
  {
    accessorKey: "total_chapters",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="text-xs"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Total Chapters
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-right font-medium">
          {row.original.total_chapters}
        </div>
      );
    },

    sortingFn: (rowA, rowB, columnId) => {
      const valueA = rowA.getValue<number>(columnId);
      const valueB = rowB.getValue<number>(columnId);

      return valueA - valueB; // Ascending order
    },
  },
];

interface ShortNovelsProps {
  data: NovelDetailResponse[];
}

export const ShortNovels = memo(({ data: initialData }: ShortNovelsProps) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [rowSelection, setRowSelection] = useState({});
  // const [tableState, setTableState] = useState({});

  const columns = useMemo(() => getColumns(), []);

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
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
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
    </div>
  );
});
