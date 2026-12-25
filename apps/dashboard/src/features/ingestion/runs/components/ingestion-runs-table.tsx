"use client";

import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { Button } from "@basango/ui/components/button";
import { DataTable } from "@basango/ui/components/data-table";
import { TableToolbar } from "@basango/ui/components/table-toolbar/table-toolbar";
import { useTableStore } from "@basango/ui/stores/table-store";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";

import { runStateOptions } from "../../shared/ingestion-states";
import { buildIngestionRunsQuery } from "../ingestion-runs-query";
import { IngestionLifecycleCleanup } from "./ingestion-lifecycle-cleanup";
import { IngestionRunsBulkActions } from "./ingestion-runs-bulk-actions";
import { ingestionRunColumns } from "./ingestion-runs-columns";

const DEFAULT_TABLE_ID = "operations.recent-runs";

const stateFacets = [{ columnId: "state", options: runStateOptions, title: "Status" }];
const stateViews = { allLabel: "All runs", columnId: "state", options: runStateOptions };

type IngestionRunsTableProps = {
  agentId?: string;
  /** The list is what the page is about: its states and its cleanup go to the page bar. */
  isPageList?: boolean;
  realtime?: boolean;
  refetchInterval?: false | number;
  sourceId?: string;
  tableId?: string;
};

export function IngestionRunsTable({
  agentId,
  isPageList = false,
  realtime = true,
  refetchInterval = false,
  sourceId,
  tableId = DEFAULT_TABLE_ID,
}: IngestionRunsTableProps) {
  const trpc = useTRPC();
  const initialState = {
    columnVisibility: hiddenColumns({ agentId, sourceId }),
    pagination: { pageIndex: 0, pageSize: 10 },
    sorting: [{ desc: true, id: "lastSignalAt" }],
  };
  const store = useTableStore(tableId, initialState);
  const queryInput = buildIngestionRunsQuery(store, sourceId, agentId);
  const transportOptions = realtime ? { trpc: { context: { realtime: true } } } : {};
  const listRuns = useQuery({
    ...trpc.operations.listIngestionRuns.queryOptions(queryInput, {
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      retry: false,
      ...transportOptions,
    }),
    placeholderData: keepPreviousData,
    refetchInterval,
  });

  return (
    <>
      {listRuns.isError ? (
        <Alert variant="destructive">
          <AlertTitle>Recent runs could not be loaded</AlertTitle>
          <AlertDescription className="flex items-center justify-between gap-3">
            <span>Check the API connection and try again.</span>
            <Button onClick={() => listRuns.refetch()} size="sm" type="button" variant="outline">
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}
      <DataTable
        columns={ingestionRunColumns}
        data={listRuns.data?.items ?? []}
        emptyDescription="Runs will appear when an agent begins collecting."
        emptyTitle="No ingestion runs"
        getRowId={(run) => run.id}
        initialState={initialState}
        loading={listRuns.isPending}
        pageCount={listRuns.data?.pagination.pages ?? 1}
        rowCount={listRuns.data?.pagination.total}
        tableId={tableId}
        toolbar={(toolbar) => (
          <TableToolbar
            {...toolbar}
            bulkActions={<IngestionRunsBulkActions table={toolbar.table} />}
            facets={stateFacets}
            searchPlaceholder={searchPlaceholder({ agentId, sourceId })}
            views={isPageList ? stateViews : undefined}
          >
            {isPageList ? (
              <IngestionLifecycleCleanup
                onCleaned={() => {
                  toolbar.table.resetRowSelection();
                  toolbar.table.setPageIndex(0);
                }}
              />
            ) : null}
          </TableToolbar>
        )}
      />
    </>
  );
}

type RunsOwner = Pick<IngestionRunsTableProps, "agentId" | "sourceId">;

/** The counts that say the least start hidden, and more of them where the list shares the page with a panel. */
function hiddenColumns({ agentId, sourceId }: RunsOwner): Record<string, boolean> {
  const isPartOfRecord = Boolean(agentId ?? sourceId);

  return {
    agentId: !agentId,
    articlesDiscovered: !sourceId,
    articlesFailed: !sourceId,
    articlesPersisted: !isPartOfRecord,
    articlesProcessed: false,
    articlesSkipped: false,
  };
}

function searchPlaceholder({ agentId, sourceId }: RunsOwner): string {
  if (sourceId) {
    return "Search agent or error";
  }

  return agentId ? "Search source or error" : "Search source, agent or error";
}
