"use client";

import { BreakdownList } from "@basango/ui/components/charts/breakdown-list";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { EmptyNote } from "@basango/ui/components/empty-note";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";

const SOURCE_LIMIT = 8;

export function SourceDistributionCard() {
  const trpc = useTRPC();
  const { data, isPending } = useQuery(
    trpc.articles.getSourceDistribution.queryOptions({ limit: SOURCE_LIMIT }),
  );
  const buckets = (data?.items ?? []).map(({ count, id, name, percentage }) => ({
    count,
    key: id,
    label: name,
    share: percentage,
  }));

  return (
    <ChartCard
      description="Share of articles by source."
      isLoading={isPending}
      title="Source distribution"
    >
      {buckets.length > 0 ? (
        <BreakdownList buckets={buckets} />
      ) : (
        <EmptyNote>No articles have been collected yet.</EmptyNote>
      )}
    </ChartCard>
  );
}
