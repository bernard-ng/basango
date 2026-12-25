import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { EmptyNote } from "@basango/ui/components/empty-note";
import { RecordLink, RecordList, RecordListRow } from "@basango/ui/components/record-list";
import { Link } from "@tanstack/react-router";

import { IngestionStateDot } from "../../shared/components/ingestion-state-dot";
import { relativeTime } from "../../shared/ingestion-formatters";
import type { IngestionAgent } from "../types";

type AgentHealthCardProps = {
  agents: IngestionAgent[];
};

export function AgentHealthCard({ agents }: AgentHealthCardProps) {
  return (
    <ChartCard
      description="An agent is offline after one minute without a heartbeat."
      title="Agent health"
    >
      {agents.length === 0 ? (
        <EmptyNote>No ingestion agent has connected yet.</EmptyNote>
      ) : (
        <div className="-mx-2.5 max-h-56 overflow-y-auto px-2.5 [scrollbar-width:thin]">
          <RecordList>
            {agents.map((agent) => (
              <RecordListRow
                caption={agentCaption(agent)}
                details={<IngestionStateDot state={agent.state} />}
                key={agent.id}
              >
                <RecordLink render={<Link params={{ agentId: agent.id }} to="/agents/$agentId" />}>
                  {agent.id}
                </RecordLink>
              </RecordListRow>
            ))}
          </RecordList>
        </div>
      )}
    </ChartCard>
  );
}

function agentCaption({ lastSeenAt, version }: IngestionAgent): string {
  const seen = `seen ${relativeTime(lastSeenAt)}`;

  return version ? `v${version} · ${seen}` : seen;
}
