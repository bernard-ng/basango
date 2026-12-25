"use client";

import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { PageHeader } from "@basango/ui/components/page-header";
import { PageBackLink, PageToolbar, PageToolbarActions } from "@basango/ui/components/page-toolbar";
import { usePageLabel } from "@basango/ui/components/page-toolbar-slots";
import {
  PanelPage,
  PanelPageAside,
  PanelPageBody,
  PanelPageContent,
  PanelPageTrigger,
} from "@basango/ui/components/panel-page";
import {
  Property,
  PropertyCard,
  PropertyLink,
  PropertyPanel,
} from "@basango/ui/components/property-panel";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

import { useTRPC } from "#dashboard/app/trpc/client";
import { formatNumber } from "#dashboard/app/utils/formatters";

import { PipelineStagesCard } from "../../operations/components/pipeline-stages-card";
import { ThroughputCard } from "../../operations/components/throughput-card";
import { IngestionStateDot } from "../../shared/components/ingestion-state-dot";
import { formatDateTime, formatDuration } from "../../shared/ingestion-formatters";
import { IngestionRunActivityTable } from "../components/ingestion-run-activity-table";
import { createRunDetailsModel } from "../run-details-model";
import type { IngestionRun } from "../types";

type IngestionRunDetailsPageProps = {
  runId: string;
};

export function IngestionRunDetailsPage({ runId }: IngestionRunDetailsPageProps) {
  const trpc = useTRPC();
  const detailsQuery = useSuspenseQuery({
    ...trpc.operations.getIngestionRunDetails.queryOptions({ runId }),
    refetchInterval: (query) => {
      const state = query.state.data?.run.state;

      return state === "preparing" || state === "running" ? 3_000 : false;
    },
  });
  const { run } = detailsQuery.data;
  const model = createRunDetailsModel(detailsQuery.data);
  const isLive = run.state === "preparing" || run.state === "running";

  usePageLabel(run.sourceId);

  return (
    <PanelPage>
      <PageToolbar>
        <PageBackLink render={<Link to="/ingestion" />}>Back to ingestion</PageBackLink>
        <IngestionStateDot state={run.state} />
        <PageToolbarActions panel={<PanelPageTrigger name="the properties" />} />
      </PageToolbar>
      <PanelPageBody>
        <PanelPageContent>
          <PageHeader
            description="What the crawler collected during this run."
            title={run.sourceId}
          />
          {run.error ? (
            <Alert variant="destructive">
              <AlertTitle>The run reported an error</AlertTitle>
              <AlertDescription className="wrap-break-word">{run.error}</AlertDescription>
            </Alert>
          ) : null}
          <div className="grid gap-3 @6xl/main:grid-cols-3">
            <ThroughputCard
              className="@6xl/main:col-span-2"
              data={model.throughputSeries}
              description="Articles over the run, from its first signal to its latest one."
            />
            <PipelineStagesCard
              data={model.pipelineData}
              description="Articles of this run, as a share of what was discovered."
            />
          </div>
          <section className="mt-2 flex flex-col gap-3">
            <div>
              <h2 className="type-title-part">Activity</h2>
              <p className="text-muted-foreground text-sm">
                Every signal the crawler sent during this run, newest first.
              </p>
            </div>
            <IngestionRunActivityTable isLive={isLive} runId={run.id} />
          </section>
        </PanelPageContent>
        <PanelPageAside>
          <RunProperties run={run} />
        </PanelPageAside>
      </PanelPageBody>
    </PanelPage>
  );
}

function RunProperties({ run }: { run: IngestionRun }) {
  return (
    <PropertyPanel label="Run properties">
      <PropertyCard title="Run">
        <Property label="Status">
          <IngestionStateDot state={run.state} />
        </Property>
        <Property label="Agent">
          <PropertyLink render={<Link params={{ agentId: run.agentId }} to="/agents/$agentId" />}>
            {run.agentId}
          </PropertyLink>
        </Property>
        <Property label="Started">{formatDateTime(run.startedAt ?? run.createdAt)}</Property>
        <Property label="Last activity">{formatDateTime(run.lastSignalAt)}</Property>
        <Property label="Duration">{formatDuration(run.durationMs)}</Property>
        <Property label="Identifier">
          <span className="break-all font-mono text-2xs">{run.id}</span>
        </Property>
      </PropertyCard>
      <PropertyCard title="Articles">
        <Property label="Discovered">{formatNumber(run.articlesDiscovered)}</Property>
        <Property label="Processed">{formatNumber(run.articlesProcessed ?? 0)}</Property>
        <Property label="Persisted">{formatNumber(run.articlesPersisted)}</Property>
        <Property label="Skipped">{formatNumber(run.articlesSkipped ?? 0)}</Property>
        <Property label="Delivered">{formatNumber(run.articlesDelivered)}</Property>
        <Property label="Failed">{formatNumber(run.articlesFailed)}</Property>
      </PropertyCard>
    </PropertyPanel>
  );
}
