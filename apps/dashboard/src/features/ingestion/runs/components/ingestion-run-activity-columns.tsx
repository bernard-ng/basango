import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { endAlignedColumn } from "@basango/ui/lib/column-meta";

import {
  createCountColumn,
  createErrorColumn,
  createEventColumn,
  createOccurredAtColumn,
} from "../../shared/components/activity-cells";
import { formatDuration } from "../../shared/ingestion-formatters";
import type { IngestionRunActivity } from "../types";

const counts = [
  ["articlesDiscovered", "Discovered"],
  ["articlesProcessed", "Processed"],
  ["articlesPersisted", "Persisted"],
  ["articlesSkipped", "Skipped"],
  ["articlesDelivered", "Delivered"],
  ["articlesFailed", "Failed"],
] as const;

export const ingestionRunActivityColumns: DataTableColumnDef<IngestionRunActivity>[] = [
  createEventColumn(),
  createOccurredAtColumn(),
  ...counts.map(([key, header]) => ({
    ...createCountColumn<IngestionRunActivity>(key, header),
    enableSorting: false,
  })),
  {
    accessorKey: "durationMs",
    cell: ({ row }) => formatDuration(row.original.durationMs),
    enableSorting: false,
    header: "Duration",
    meta: endAlignedColumn,
  },
  createErrorColumn(),
];
