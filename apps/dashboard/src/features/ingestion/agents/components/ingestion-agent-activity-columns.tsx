import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { Link } from "@tanstack/react-router";

import {
  createCountColumn,
  createErrorColumn,
  createEventColumn,
  createOccurredAtColumn,
} from "../../shared/components/activity-cells";
import type { IngestionAgentActivity } from "../types";

export const ingestionAgentActivityColumns: DataTableColumnDef<IngestionAgentActivity>[] = [
  createEventColumn(),
  createOccurredAtColumn(),
  {
    accessorKey: "sourceId",
    cell: ({ row }) =>
      row.original.runId ? (
        <Link
          className="font-medium hover:underline"
          params={{ runId: row.original.runId }}
          title={`Open run ${row.original.runId}`}
          to="/runs/$runId"
        >
          {row.original.sourceId ?? "Unknown source"}
        </Link>
      ) : (
        <span className="text-muted-foreground">{row.original.sourceId ?? "—"}</span>
      ),
    enableSorting: false,
    header: "Run",
  },
  {
    ...createCountColumn<IngestionAgentActivity>("articlesDiscovered", "Discovered"),
    enableSorting: false,
  },
  {
    ...createCountColumn<IngestionAgentActivity>("articlesPersisted", "Persisted"),
    enableSorting: false,
  },
  {
    ...createCountColumn<IngestionAgentActivity>("articlesDelivered", "Delivered"),
    enableSorting: false,
  },
  createErrorColumn(),
];
