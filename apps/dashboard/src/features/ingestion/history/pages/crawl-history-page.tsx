"use client";

import type { IngestionRunState, IngestionRunsQuery } from "@basango/domain/models";
import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { Button } from "@basango/ui/components/button";
import { EmptyState } from "@basango/ui/components/empty-state";
import { ListFooter } from "@basango/ui/components/list-footer";
import {
  PageToolbar,
  PageToolbarActions,
  ToolbarIconButton,
} from "@basango/ui/components/page-toolbar";
import { PillGroup, type PillOption } from "@basango/ui/components/pill-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@basango/ui/components/select";
import { Skeleton } from "@basango/ui/components/skeleton";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { RefreshCwIcon, TimerIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";

import { runStateOptions } from "../../shared/ingestion-states";
import { CrawlHistoryLegend } from "../components/crawl-history-legend";
import { CrawlHistoryTimeline } from "../components/crawl-history-timeline";
import { CRAWL_HISTORY_PAGE_SIZE, type CrawlHistorySort } from "../crawl-history-model";

type RunStateChoice = IngestionRunState | "all";

const stateOptions: readonly PillOption<RunStateChoice>[] = [
  { label: "All runs", value: "all" },
  ...runStateOptions,
];

const sortLabels: Record<CrawlHistorySort, string> = {
  latest: "Latest first",
  slowest: "Slowest first",
  work: "Most work first",
};

export function CrawlHistoryPage() {
  const trpc = useTRPC();
  const [page, setPage] = useState(1);
  const [state, setState] = useState<RunStateChoice>("all");
  const [sort, setSort] = useState<CrawlHistorySort>("latest");
  const queryInput = useMemo(() => buildHistoryQuery({ page, sort, state }), [page, sort, state]);
  const history = useQuery({
    ...trpc.operations.listIngestionRuns.queryOptions(queryInput, {
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      retry: false,
    }),
    placeholderData: keepPreviousData,
  });
  const runs = history.data?.items ?? [];
  const pagination = history.data?.pagination;

  return (
    <main className="-mb-4 flex h-[calc(var(--app-viewport-height)-5rem)] min-h-120 flex-col">
      <PageToolbar>
        <PillGroup
          label="Status of the runs"
          onChange={(value) => {
            setPage(1);
            setState(value);
          }}
          options={stateOptions}
          value={state}
        />
        <PageToolbarActions>
          <SortSelect
            onChange={(value) => {
              setPage(1);
              setSort(value);
            }}
            value={sort}
          />
          <ToolbarIconButton
            disabled={history.isFetching}
            label="Refresh"
            onClick={() => history.refetch()}
            type="button"
          >
            <RefreshCwIcon className={history.isFetching ? "animate-spin" : undefined} />
          </ToolbarIconButton>
        </PageToolbarActions>
      </PageToolbar>
      <h1 className="sr-only">Timeline</h1>

      {history.isError ? (
        <Alert className="my-4" variant="destructive">
          <AlertTitle>Timeline could not be loaded</AlertTitle>
          <AlertDescription className="flex items-center justify-between gap-3">
            <span>Check the API connection and try again.</span>
            <Button onClick={() => history.refetch()} size="sm" type="button" variant="outline">
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}

      <div className="-mx-4 flex min-h-0 flex-1 flex-col border-t">
        <div className="min-h-0 flex-1">
          {history.isPending ? (
            <TimelineSkeleton />
          ) : runs.length > 0 ? (
            <CrawlHistoryTimeline runs={runs} />
          ) : (
            <EmptyState
              className="h-full border-0"
              description="Try another status, or wait until an agent begins collecting from a source."
              icon={<TimerIcon />}
              title="No crawl jobs"
            />
          )}
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t px-4 pt-3 @2xl/main:flex-row @2xl/main:items-center @2xl/main:justify-between">
          <CrawlHistoryLegend />
          {pagination ? (
            <ListFooter
              isFetching={history.isFetching}
              onPageChange={setPage}
              page={pagination.current}
              pageCount={pagination.pages}
              pageSize={CRAWL_HISTORY_PAGE_SIZE}
              total={pagination.total}
            />
          ) : null}
        </div>
      </div>
    </main>
  );
}

type SortSelectProps = {
  onChange: (sort: CrawlHistorySort) => void;
  value: CrawlHistorySort;
};

function SortSelect({ onChange, value }: SortSelectProps) {
  return (
    <Select
      items={sortLabels}
      onValueChange={(sort) => {
        if (sort) {
          onChange(sort);
        }
      }}
      value={value}
    >
      <SelectTrigger
        aria-label="Sort the runs"
        className="rounded-full text-sm data-[size=default]:h-7"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectItem value="latest">{sortLabels.latest}</SelectItem>
        <SelectItem value="slowest">{sortLabels.slowest}</SelectItem>
        <SelectItem value="work">{sortLabels.work}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function TimelineSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-3 p-4">
      {Array.from({ length: 9 }, (_, index) => (
        <div className="flex h-7 items-center gap-6" key={index}>
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-5 flex-1" />
        </div>
      ))}
    </div>
  );
}

function buildHistoryQuery({
  page,
  sort,
  state,
}: {
  page: number;
  sort: CrawlHistorySort;
  state: RunStateChoice;
}): IngestionRunsQuery {
  const states = state === "all" ? undefined : [state];
  const filters = states ? { states } : undefined;
  const sortFields = {
    latest: "lastSignalAt",
    slowest: "durationMs",
    work: "articlesDiscovered",
  } as const;

  return {
    filters,
    page: { current: page, limit: CRAWL_HISTORY_PAGE_SIZE },
    sort: { direction: "desc", field: sortFields[sort] },
  };
}
