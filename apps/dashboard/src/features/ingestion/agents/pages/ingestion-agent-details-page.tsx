"use client";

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
import { PillGroup, type PillOption } from "@basango/ui/components/pill-group";
import {
  EmptyProperty,
  Property,
  PropertyCard,
  PropertyLink,
  PropertyPanel,
} from "@basango/ui/components/property-panel";
import { StatusDot } from "@basango/ui/components/status-dot";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";
import { formatNumber } from "#dashboard/app/utils/formatters";

import { IngestionRunsTable } from "../../runs/components/ingestion-runs-table";
import { IngestionStateDot } from "../../shared/components/ingestion-state-dot";
import { formatDateTime } from "../../shared/ingestion-formatters";
import { IngestionAgentActivityTable } from "../components/ingestion-agent-activity-table";

type AgentSection = "activity" | "runs";

type IngestionAgentDetailsPageProps = {
  agentId: string;
};

const sections: readonly PillOption<AgentSection>[] = [
  { label: "Runs", value: "runs" },
  { label: "Activity", value: "activity" },
];

const sectionDescriptions: Record<AgentSection, string> = {
  activity: "Heartbeats, resets and run signals this agent reported, newest first.",
  runs: "Every ingestion run given to this agent.",
};

export function IngestionAgentDetailsPage({ agentId }: IngestionAgentDetailsPageProps) {
  const trpc = useTRPC();
  const detailsQuery = useSuspenseQuery({
    ...trpc.operations.getIngestionAgentDetails.queryOptions({ agentId }),
    refetchInterval: 5_000,
  });
  const [section, setSection] = useState<AgentSection>("runs");
  const { agent, summary } = detailsQuery.data;

  usePageLabel(agent.id);

  return (
    <PanelPage>
      <PageToolbar>
        <PageBackLink render={<Link to="/ingestion" />}>Back to ingestion</PageBackLink>
        <PillGroup
          label="Sections of the agent"
          onChange={setSection}
          options={sections}
          value={section}
        />
        <PageToolbarActions panel={<PanelPageTrigger name="the properties" />} />
      </PageToolbar>
      <PanelPageBody>
        <PanelPageContent>
          <PageHeader description={sectionDescriptions[section]} title={agent.id} />
          {section === "runs" ? (
            <IngestionRunsTable
              agentId={agent.id}
              realtime={false}
              refetchInterval={5_000}
              tableId={`agent.${agent.id}.ingestion-runs`}
            />
          ) : (
            <IngestionAgentActivityTable agentId={agent.id} />
          )}
        </PanelPageContent>
        <PanelPageAside>
          <PropertyPanel label="Agent properties">
            <PropertyCard title="Status">
              <Property label="Connection">
                <StatusDot tone={agent.online ? "success" : "danger"}>
                  {agent.online ? "Online" : "Offline"}
                </StatusDot>
              </Property>
              <Property label="State">
                <IngestionStateDot state={agent.state} />
              </Property>
              <Property label="Active run">
                {agent.activeRunId ? (
                  <PropertyLink
                    className="break-all font-mono text-2xs"
                    render={<Link params={{ runId: agent.activeRunId }} to="/runs/$runId" />}
                  >
                    {agent.activeRunId}
                  </PropertyLink>
                ) : (
                  <EmptyProperty>None</EmptyProperty>
                )}
              </Property>
              <Property label="Version">
                {agent.version ? `v${agent.version}` : <EmptyProperty>Unknown</EmptyProperty>}
              </Property>
              <Property label="Last seen">{formatDateTime(agent.lastSeenAt)}</Property>
              <Property label="Registered">{formatDateTime(agent.registeredAt)}</Property>
            </PropertyCard>
            <PropertyCard title="History">
              <Property label="Runs">{formatNumber(summary.totalRuns)}</Property>
              <Property label="Completed">{formatNumber(summary.completedRuns)}</Property>
              <Property label="Failed">{formatNumber(summary.failedRuns)}</Property>
              <Property label="Delivered">{formatNumber(summary.articlesDelivered)}</Property>
            </PropertyCard>
          </PropertyPanel>
        </PanelPageAside>
      </PanelPageBody>
    </PanelPage>
  );
}
