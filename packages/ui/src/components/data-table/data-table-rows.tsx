import { flexRender } from "@tanstack/react-table";

import type { DataTableInstance } from "./data-table-contracts";
import { DataTableEmpty } from "./data-table-empty";
import { DataTableBody, DataTableCell, DataTableRow } from "./data-table-parts";
import { DataTableRowsSkeleton } from "./data-table-rows-skeleton";

type DataTableRowsProps<TData> = {
  emptyDescription?: string;
  emptyTitle?: string;
  isLoading?: boolean;
  table: DataTableInstance<TData>;
};

export function DataTableRows<TData>({
  emptyDescription,
  emptyTitle,
  isLoading = false,
  table,
}: DataTableRowsProps<TData>) {
  const columnCount = table.getVisibleLeafColumns().length;

  if (isLoading) {
    return <DataTableRowsSkeleton columns={columnCount} />;
  }

  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return (
      <DataTableBody>
        <DataTableRow>
          <DataTableCell className="whitespace-normal" colSpan={columnCount}>
            <DataTableEmpty
              emptyDescription={emptyDescription}
              emptyTitle={emptyTitle}
              table={table}
            />
          </DataTableCell>
        </DataTableRow>
      </DataTableBody>
    );
  }

  return (
    <DataTableBody>
      {rows.map((row) => (
        <DataTableRow data-state={row.getIsSelected() ? "selected" : undefined} key={row.id}>
          {row.getVisibleCells().map((cell) => (
            <DataTableCell
              data-align={cell.column.columnDef.meta?.align}
              data-width={cell.column.columnDef.meta?.width}
              key={cell.id}
            >
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </DataTableCell>
          ))}
        </DataTableRow>
      ))}
    </DataTableBody>
  );
}
