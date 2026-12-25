import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { BreakdownList } from "@basango/ui/components/charts/breakdown-list";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { EmptyNote } from "@basango/ui/components/empty-note";
import {
  MetricStrip,
  MetricStripItem,
  MetricStripItemSkeleton,
} from "@basango/ui/components/metric-strip";
import { formatPercent } from "@basango/ui/lib/format";

import { formatNumber } from "#dashboard/app/utils/formatters";

type ClusteringStatsProps = {
  /** Missing while it loads. */
  stats?: RouterOutputs["categories"]["stats"];
};

const METRIC_COUNT = 4;
const DISTRIBUTION_LIMIT = 10;

export function ClusteringMetrics({ stats }: ClusteringStatsProps) {
  if (!stats) {
    return (
      <MetricStrip columns={METRIC_COUNT}>
        {Array.from({ length: METRIC_COUNT }, (_, index) => (
          <MetricStripItemSkeleton key={index} />
        ))}
      </MetricStrip>
    );
  }

  return (
    <MetricStrip columns={METRIC_COUNT}>
      <MetricStripItem
        description={`${formatNumber(stats.clustered)} of ${formatNumber(stats.total)} articles`}
        title="Clustering coverage"
        value={formatPercent(stats.clusteringPercent)}
      />
      <MetricStripItem
        description={`${formatNumber(stats.total)} collected articles`}
        title="Clustered articles"
        value={formatNumber(stats.clustered)}
      />
      <MetricStripItem
        description="Waiting for the clustering worker"
        title="Pending clustering"
        value={formatNumber(stats.pending)}
      />
      <MetricStripItem
        description={`${formatNumber(stats.unassigned)} currently unassigned`}
        title="Fallback assignments"
        value={formatNumber(stats.fallbackAssignments)}
      />
    </MetricStrip>
  );
}

export function AssignmentDistributionCard({ stats }: ClusteringStatsProps) {
  const buckets = (stats?.categories ?? [])
    .map(({ articleCount, id, name }) => ({ count: articleCount, key: id, label: name }))
    .sort((left, right) => right.count - left.count);

  return (
    <ChartCard
      description="Articles by category, largest first."
      isLoading={!stats}
      title="Assignment distribution"
    >
      {buckets.some(({ count }) => count > 0) ? (
        <BreakdownList buckets={buckets} limit={DISTRIBUTION_LIMIT} otherLabel="Other categories" />
      ) : (
        <EmptyNote>No article has a category yet.</EmptyNote>
      )}
    </ChartCard>
  );
}
