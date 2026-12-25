"use client";

import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { TrendLegend } from "@basango/ui/components/charts/trend-legend";
import { formatSignedPercent } from "@basango/ui/lib/format";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";
import { AreaChart } from "#dashboard/features/content/shared/components/area-chart";
import {
  ChartPeriodPicker,
  useChartPeriodFilter,
} from "#dashboard/features/content/shared/components/chart-filters";
import { deltaTrend } from "#dashboard/features/content/shared/utils/delta-trend";

type PublicationTrendCardProps = { className?: string };

export function PublicationTrendCard({ className }: PublicationTrendCardProps) {
  const trpc = useTRPC();
  const period = useChartPeriodFilter();
  const { data, isPending } = useQuery(
    trpc.articles.getPublications.queryOptions({ range: period.range }),
  );

  return (
    <ChartCard
      action={<ChartPeriodPicker defaultDays={period.defaultDays} />}
      className={className}
      description="Articles collected per day over the selected period."
      isLoading={isPending}
      title="Publications"
    >
      <div className="flex flex-col gap-3">
        <AreaChart data={data?.items ?? []} />
        {data?.meta ? (
          <TrendLegend
            items={[
              { color: "var(--chart-2)", label: "This period", value: data.meta.current },
              {
                color: "var(--ring)",
                label: `Previous period (${formatSignedPercent(deltaTrend(data.meta.delta))})`,
                value: data.meta.previous,
              },
            ]}
          />
        ) : null}
      </div>
    </ChartCard>
  );
}
