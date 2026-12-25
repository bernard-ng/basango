"use client";

import { type Row, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { ReactNode } from "react";

import { type TableStateDefaults, useTableStore } from "../../stores/table-store";
import { Table } from "../table";
import type { DataTableColumnDef, DataTableToolbarProps } from "./data-table-contracts";
import { DataTableHeader } from "./data-table-header";
import { DataTablePagination } from "./data-table-pagination";
import { DataTableRows } from "./data-table-rows";

export type DataTableProps<TData> = {
  columns: DataTableColumnDef<TData>[];
  data?: TData[];
  emptyDescription?: string;
  emptyTitle?: string;
  getRowId?: (originalRow: TData, index: number, parent?: Row<TData>) => string;
  initialState?: TableStateDefaults;
  loading?: boolean;
  pageCount?: number;
  /** The rows of the whole list. */
  rowCount?: number;
  tableId: string;
  toolbar?: (props: DataTableToolbarProps<TData>) => ReactNode;
};

const emptyData: never[] = [];

/** A list with server-driven sorting, filters and pages. It rests on the page, without a card around it. */
export function DataTable<TData>({
  columns,
  data = emptyData,
  emptyDescription,
  emptyTitle,
  getRowId,
  initialState,
  loading = false,
  pageCount,
  rowCount,
  tableId,
  toolbar: Toolbar,
}: DataTableProps<TData>) {
  const store = useTableStore(tableId, initialState);
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
    initialState: {
      columnVisibility: initialState?.columnVisibility ?? {},
      sorting: initialState?.sorting ?? [],
    },
    manualFiltering: true,
    manualPagination: true,
    manualSorting: true,
    onColumnFiltersChange: store.setColumnFilters,
    onColumnVisibilityChange: store.setColumnVisibility,
    onGlobalFilterChange: store.setGlobalFilter,
    onPaginationChange: store.setPagination,
    onRowSelectionChange: store.setRowSelection,
    onSortingChange: store.setSorting,
    pageCount: Math.max(pageCount ?? 1, 1),
    rowCount,
    state: {
      columnFilters: store.columnFilters,
      columnVisibility: store.columnVisibility,
      globalFilter: store.globalFilter,
      pagination: store.pagination,
      rowSelection: store.rowSelection,
      sorting: store.sorting,
    },
  });

  return (
    <div className="flex min-w-0 flex-col gap-4" data-slot="data-table">
      {Toolbar?.({ rowCount, store, table })}
      {/* A little wider than the page, so that the block behind a row goes past its text while the text stays under the title. */}
      <div className="-mx-2 w-[calc(100%+1rem)] in-[main>[data-slot=data-table]]:-mx-4 in-[main>[data-slot=data-table]]:w-[calc(100%+2rem)]">
        <Table>
          <DataTableHeader table={table} />
          <DataTableRows
            emptyDescription={emptyDescription}
            emptyTitle={emptyTitle}
            isLoading={loading}
            table={table}
          />
        </Table>
      </div>
      <DataTablePagination rowCount={rowCount} table={table} />
    </div>
  );
}
