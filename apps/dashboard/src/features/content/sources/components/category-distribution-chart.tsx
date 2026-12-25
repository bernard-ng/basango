"use client";

import { ChartContainer, ChartTooltip } from "@basango/ui/components/chart";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { CollapsibleSection } from "@basango/ui/components/collapsible-section";
import { EmptyNote } from "@basango/ui/components/empty-note";
import { useQuery } from "@tanstack/react-query";
import type { DefaultTooltipContentProps, TooltipProps } from "recharts";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "#dashboard/app/components/recharts";
import { useTRPC } from "#dashboard/app/trpc/client";
import { formatNumber } from "#dashboard/app/utils/formatters";

import { buildCategoryDistributionChartModel } from "../category-distribution-model";
import { labelColor } from "../label-colors";

const BAR_ROW_HEIGHT = 32;
const BAR_SIZE = 14;
const AXIS_HEIGHT = 28;

type CategoryDistributionChartProps = {
  sourceId: string;
};

export function CategoryDistributionChart({ sourceId }: CategoryDistributionChartProps) {
  const trpc = useTRPC();
  const { data, isPending } = useQuery(
    trpc.sources.getCategoryDistribution.queryOptions({
      id: sourceId,
    }),
  );
  const model = buildCategoryDistributionChartModel(data?.items ?? []);

  return (
    <ChartCard
      description="Each bar is a Basango category; its segments are the labels the source gave."
      isLoading={isPending}
      title="Categories"
    >
      {model.data.length > 0 ? (
        <div className="flex flex-col gap-4">
          <ChartContainer
            className="aspect-auto w-full"
            config={{}}
            style={{ height: model.data.length * BAR_ROW_HEIGHT + AXIS_HEIGHT }}
          >
            <BarChart
              accessibilityLayer
              barSize={BAR_SIZE}
              data={model.data}
              layout="vertical"
              margin={{ left: 0, right: 12 }}
            >
              <CartesianGrid
                horizontal={false}
                stroke="var(--foreground)"
                strokeDasharray="3 3"
                strokeOpacity={0.1}
              />
              <YAxis
                axisLine={false}
                dataKey="category"
                tickLine={false}
                type="category"
                width={140}
              />
              <XAxis
                allowDecimals={false}
                axisLine={false}
                height={AXIS_HEIGHT}
                tickLine={false}
                type="number"
              />
              <ChartTooltip content={<CategoryDistributionTooltip />} cursor={false} />
              {model.series.map((series, rank) => (
                <Bar
                  dataKey={series.dataKey}
                  fill={labelColor(rank)}
                  key={series.dataKey}
                  name={series.category}
                  stackId="originalCategory"
                  stroke="var(--card)"
                />
              ))}
            </BarChart>
          </ChartContainer>
          <CollapsibleSection
            count={model.series.length}
            headingClassName="mb-2 h-6 text-xs"
            title="Source labels"
          >
            <ul className="grid max-h-40 grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-x-6 gap-y-1.5 overflow-y-auto text-xs [scrollbar-width:thin]">
              {model.series.map((series, rank) => (
                <li className="flex min-w-0 items-center gap-2" key={series.dataKey}>
                  <ColorDot color={labelColor(rank)} />
                  <span className="truncate" title={series.category}>
                    {series.category}
                  </span>
                  <span className="ml-auto text-muted-foreground tabular-nums">
                    {formatNumber(series.count)}
                  </span>
                </li>
              ))}
            </ul>
          </CollapsibleSection>
        </div>
      ) : (
        <EmptyNote>No article of this source has a category yet.</EmptyNote>
      )}
    </ChartCard>
  );
}

function ColorDot({ color }: { color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-2 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

function CategoryDistributionTooltip(
  props: TooltipProps<number, string> &
    Omit<DefaultTooltipContentProps<number, string>, "accessibilityLayer">,
) {
  const visibleItems = props.payload?.filter(
    (item) => typeof item.value === "number" && item.value > 0,
  );

  if (!props.active || !visibleItems?.length) {
    return null;
  }

  return (
    <div className="grid min-w-48 gap-2 rounded-xl border border-popover-border bg-popover px-3 py-2 text-popover-foreground text-xs shadow-menu">
      <p className="font-medium">{String(props.label)}</p>
      <div className="grid gap-1.5">
        {visibleItems.map((item) => (
          <div className="flex items-center gap-2" key={String(item.dataKey)}>
            <ColorDot color={item.color} />
            <span className="text-muted-foreground">{item.name}</span>
            <span className="ml-auto font-medium tabular-nums">
              {formatNumber(Number(item.value))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
