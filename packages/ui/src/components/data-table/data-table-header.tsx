import { flexRender } from "@tanstack/react-table";

import { cn } from "../../lib/utils";
import type { DataTableInstance } from "./data-table-contracts";
import { DataTableHead, DataTableHeadCell, DataTableRow } from "./data-table-parts";
import { DataTableSortToggle } from "./data-table-sort-toggle";

type DataTableHeaderProps<TData> = {
  table: DataTableInstance<TData>;
};

export function DataTableHeader<TData>({ table }: DataTableHeaderProps<TData>) {
  return (
    <DataTableHead>
      {table.getHeaderGroups().map((headerGroup) => (
        <DataTableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <DataTableHeadCell
              aria-sort={ariaSort(header.column.getIsSorted())}
              data-align={header.column.columnDef.meta?.align}
              data-width={header.column.columnDef.meta?.width}
              key={header.id}
            >
              {!header.isPlaceholder && (
                <div
                  className={cn(
                    header.column.getCanSort() && "flex items-center",
                    header.column.columnDef.meta?.align === "end" && "justify-end",
                  )}
                >
                  {typeof header.column.columnDef.header !== "string" ? (
                    flexRender(header.column.columnDef.header, header.getContext())
                  ) : header.column.getCanSort() ? (
                    <DataTableSortToggle
                      column={header.column}
                      table={table}
                      title={header.column.columnDef.header}
                    />
                  ) : (
                    header.column.columnDef.header
                  )}
                </div>
              )}
            </DataTableHeadCell>
          ))}
        </DataTableRow>
      ))}
    </DataTableHead>
  );
}

function ariaSort(direction: false | "asc" | "desc") {
  if (!direction) {
    return undefined;
  }

  return direction === "asc" ? "ascending" : "descending";
}
