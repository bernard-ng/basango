import type { Column, ColumnDef, Row, RowData, Table } from "@tanstack/react-table";

import type { TableStore } from "../../stores/table-store";

declare module "@tanstack/react-table" {
  // The type parameters must match the declaration that this one extends.
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Amounts and counts line up on the right, head and cells alike. */
    align?: "end";
    /** The column that names the row takes the room the others leave. */
    width?: "fill" | "half";
  }
}

export type DataTableColumnDef<TData> = ColumnDef<TData>;

export type DataTableColumn<TData, TValue = unknown> = Column<TData, TValue>;

export type DataTableRow<TData> = Row<TData>;

export type DataTableInstance<TData> = Table<TData>;

/** What a table gives to the controls above its rows. */
export type DataTableToolbarProps<TData> = {
  /** The rows of the whole list, when the caller knows the total. */
  rowCount?: number;
  store: Pick<
    TableStore,
    "globalFilter" | "globalFilterInput" | "setGlobalFilter" | "setGlobalFilterInput"
  >;
  table: DataTableInstance<TData>;
};
