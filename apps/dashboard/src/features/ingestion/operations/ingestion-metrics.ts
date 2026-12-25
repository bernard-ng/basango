import { format } from "date-fns";

import type { IngestionDashboardData, IngestionMetrics, ThroughputPoint } from "./types";

const EMPTY_METRICS: IngestionMetrics = {
  delivered: 0,
  discovered: 0,
  failed: 0,
  persisted: 0,
  processed: 0,
  skipped: 0,
};
const buildThroughputSeries = (
  throughput: IngestionDashboardData["throughput"],
): ThroughputPoint[] =>
  throughput.map((point) => ({
    delivered: point.articlesDelivered,
    discovered: point.articlesDiscovered,
    label: format(new Date(point.occurredAt), "HH:mm"),
    persisted: point.articlesPersisted,
  }));

export const createDashboardModel = ({ agents, summary, throughput }: IngestionDashboardData) => {
  const onlineAgents = agents.filter((agent) => agent.online);
  const totals = { ...EMPTY_METRICS, ...summary.totals };

  return {
    activeRunsCount: summary.activeRunsCount,
    completedRunsCount: summary.completedRunsCount,
    failedRunsCount: summary.failedRunsCount,
    latencySeries: summary.runDurations
      .slice()
      .reverse()
      .map((run) => ({
        duration: Math.round((run.durationMs / 60_000) * 100) / 100,
        label: format(new Date(run.lastSignalAt), "HH:mm"),
        source: run.sourceId,
      })),
    onlineAgentsCount: onlineAgents.length,
    pipelineData: [
      { stage: "Discovered", value: totals.discovered },
      { stage: "Processed", value: totals.processed },
      { stage: "Persisted", value: totals.persisted },
      { stage: "Skipped", value: totals.skipped },
      { stage: "Delivered", value: totals.delivered },
      { stage: "Failed", value: totals.failed },
    ],
    successRate: summary.successRate,
    throughputSeries: buildThroughputSeries(throughput),
    totals,
  };
};
