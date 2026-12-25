import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { createSelectionColumn } from "@basango/ui/components/selection-column";
import { StackedCell } from "@basango/ui/components/stacked-cell";
import { endAlignedColumn, fillColumn } from "@basango/ui/lib/column-meta";
import { Link } from "@tanstack/react-router";

import { createCountColumn } from "../../shared/components/activity-cells";
import { IngestionStateDot } from "../../shared/components/ingestion-state-dot";
import { formatDuration, relativeTime } from "../../shared/ingestion-formatters";
import type { IngestionRun } from "../types";
import { IngestionRunRowActions } from "./ingestion-run-row-actions";

export const ingestionRunColumns: DataTableColumnDef<IngestionRun>[] = [
  createSelectionColumn<IngestionRun>("select"),
  {
    accessorKey: "sourceId",
    cell: ({ row }) => (
      <StackedCell
        caption={
          row.original.error ? (
            <span className="text-danger-strong" title={row.original.error}>
              {row.original.error}
            </span>
          ) : (
            row.original.id
          )
        }
      >
        <Link
          className="font-medium hover:underline"
          params={{ runId: row.original.id }}
          to="/runs/$runId"
        >
          {row.original.sourceId}
        </Link>
      </StackedCell>
    ),
    enableHiding: false,
    header: "Source",
    meta: fillColumn,
  },
  {
    accessorKey: "state",
    cell: ({ row }) => <IngestionStateDot state={row.original.state} />,
    header: "Status",
  },
  {
    accessorKey: "agentId",
    cell: ({ row }) => (
      <Link
        className="block max-w-40 truncate hover:underline"
        params={{ agentId: row.original.agentId }}
        title={row.original.agentId}
        to="/agents/$agentId"
      >
        {row.original.agentId}
      </Link>
    ),
    header: "Agent",
  },
  createCountColumn<IngestionRun>("articlesDiscovered", "Discovered"),
  createCountColumn<IngestionRun>("articlesProcessed", "Processed"),
  createCountColumn<IngestionRun>("articlesPersisted", "Persisted"),
  createCountColumn<IngestionRun>("articlesSkipped", "Skipped"),
  createCountColumn<IngestionRun>("articlesDelivered", "Delivered"),
  createCountColumn<IngestionRun>("articlesFailed", "Failed"),
  {
    accessorKey: "durationMs",
    cell: ({ row }) => formatDuration(row.original.durationMs),
    header: "Duration",
    meta: endAlignedColumn,
  },
  {
    accessorKey: "lastSignalAt",
    cell: ({ row }) => (
      <time className="text-muted-foreground text-xs">
        {relativeTime(row.original.lastSignalAt)}
      </time>
    ),
    header: "Updated",
  },
  {
    cell: ({ row }) => <IngestionRunRowActions run={row.original} />,
    enableHiding: false,
    enableSorting: false,
    header: "",
    id: "actions",
  },
];
