import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { StatusDot } from "@basango/ui/components/status-dot";
import { endAlignedColumn, fillColumn } from "@basango/ui/lib/column-meta";

import type { IngestionRunActivity } from "../../runs/types";
import { ingestionEventLabels, ingestionEventTones } from "../ingestion-events";
import { formatDateTime } from "../ingestion-formatters";

/** What every signal of a crawler has, whether its list belongs to a run or to an agent. */
type ActivitySignal = Pick<IngestionRunActivity, "error" | "occurredAt" | "type">;

export function createEventColumn<
  TActivity extends ActivitySignal,
>(): DataTableColumnDef<TActivity> {
  return {
    accessorKey: "type",
    cell: ({ row }) => (
      <StatusDot tone={ingestionEventTones[row.original.type]}>
        {ingestionEventLabels[row.original.type]}
      </StatusDot>
    ),
    enableHiding: false,
    enableSorting: false,
    header: "Event",
  };
}

export function createOccurredAtColumn<
  TActivity extends ActivitySignal,
>(): DataTableColumnDef<TActivity> {
  return {
    accessorKey: "occurredAt",
    cell: ({ row }) => (
      <time className="text-muted-foreground text-xs tabular-nums">
        {formatDateTime(row.original.occurredAt)}
      </time>
    ),
    enableSorting: false,
    header: "Occurred",
  };
}

export function createErrorColumn<
  TActivity extends ActivitySignal,
>(): DataTableColumnDef<TActivity> {
  return {
    accessorKey: "error",
    cell: ({ row }) =>
      row.original.error ? (
        <span className="block truncate text-danger-strong" title={row.original.error}>
          {row.original.error}
        </span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
    enableSorting: false,
    header: "Details",
    meta: fillColumn,
  };
}

/** A count of articles. A signal that does not carry it shows a dash. */
export function createCountColumn<TRow>(
  key: keyof TRow & string,
  header: string,
): DataTableColumnDef<TRow> {
  return {
    accessorFn: (row) => row[key],
    cell: ({ getValue }) => {
      const value = getValue();

      return typeof value === "number" ? value.toLocaleString() : "—";
    },
    header,
    id: key,
    meta: endAlignedColumn,
  };
}
