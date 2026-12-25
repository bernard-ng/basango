"use client";

import {
  MetricStrip,
  MetricStripItem,
  MetricStripItemSkeleton,
} from "@basango/ui/components/metric-strip";
import { Skeleton } from "@basango/ui/components/skeleton";
import { formatPercent } from "@basango/ui/lib/format";

import { formatNumber } from "#dashboard/app/utils/formatters";

import { createDashboardModel } from "../ingestion-metrics";
import type { IngestionDashboardData } from "../types";
import { AgentHealthCard } from "./agent-health-card";
import { PipelineStagesCard } from "./pipeline-stages-card";
import { RunDurationCard } from "./run-duration-card";
import { ThroughputCard } from "./throughput-card";

type IngestionOperationsProps = {
  /** Missing while it loads. */
  data?: IngestionDashboardData;
};

const METRIC_COUNT = 4;

export function IngestionOperations({ data }: IngestionOperationsProps) {
  if (!data) {
    return <IngestionOperationsSkeleton />;
  }

  const { agents } = data;
  const model = createDashboardModel(data);

  return (
    <>
      <MetricStrip columns={METRIC_COUNT}>
        <MetricStripItem
          description={`${formatNumber(agents.length)} registered ${agents.length === 1 ? "agent" : "agents"}`}
          title="Agents online"
          value={formatNumber(model.onlineAgentsCount)}
        />
        <MetricStripItem
          description={`${formatNumber(model.completedRunsCount)} recently completed`}
          title="Active runs"
          value={formatNumber(model.activeRunsCount)}
        />
        <MetricStripItem
          description="Across the latest 24 runs"
          title="Articles delivered"
          value={formatNumber(model.totals.delivered)}
        />
        <MetricStripItem
          description={`${formatNumber(model.failedRunsCount)} failed ${model.failedRunsCount === 1 ? "run" : "runs"}`}
          title="Run success rate"
          value={formatPercent(model.successRate)}
        />
      </MetricStrip>
      <div className="grid gap-3 @4xl/main:grid-cols-3">
        <ThroughputCard className="@4xl/main:col-span-2" data={model.throughputSeries} />
        <PipelineStagesCard data={model.pipelineData} />
        <RunDurationCard className="@4xl/main:col-span-2" data={model.latencySeries} />
        <AgentHealthCard agents={agents} />
      </div>
    </>
  );
}

function IngestionOperationsSkeleton() {
  return (
    <>
      <MetricStrip columns={METRIC_COUNT}>
        {Array.from({ length: METRIC_COUNT }, (_, index) => (
          <MetricStripItemSkeleton key={index} />
        ))}
      </MetricStrip>
      <div aria-busy="true" className="grid gap-3 @4xl/main:grid-cols-3">
        <Skeleton className="h-80 rounded-xl @4xl/main:col-span-2" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </>
  );
}
