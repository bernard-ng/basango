"use client";

import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";
import { AreaChart } from "#dashboard/features/content/shared/components/area-chart";
import {
  ChartPeriodPicker,
  useChartPeriodFilter,
} from "#dashboard/features/content/shared/components/chart-filters";

type SourcePublicationsCardProps = {
  sourceId: string;
};

export function SourcePublicationsCard({ sourceId }: SourcePublicationsCardProps) {
  const trpc = useTRPC();
  const period = useChartPeriodFilter();
  const { data, isPending } = useQuery(
    trpc.sources.getPublications.queryOptions({ id: sourceId, range: period.range }),
  );

  return (
    <ChartCard
      action={<ChartPeriodPicker defaultDays={period.defaultDays} />}
      description="Articles collected per day over the selected period."
      isLoading={isPending}
      title="Publications"
    >
      <AreaChart data={data?.items ?? []} />
    </ChartCard>
  );
}
