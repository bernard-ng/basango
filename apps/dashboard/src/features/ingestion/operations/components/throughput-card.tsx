import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@basango/ui/components/chart";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { TrendLegend } from "@basango/ui/components/charts/trend-legend";
import { useId } from "react";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "#dashboard/app/components/recharts";

import type { ThroughputPoint } from "../types";

type ThroughputSeries = Exclude<keyof ThroughputPoint, "label">;

type ThroughputCardProps = {
  className?: string;
  data: ThroughputPoint[];
  description?: string;
};

const throughputConfig = {
  delivered: { color: "var(--success)", label: "Delivered" },
  discovered: { color: "var(--ring)", label: "Discovered" },
  persisted: { color: "var(--chart-2)", label: "Persisted" },
} satisfies ChartConfig;

const series: readonly ThroughputSeries[] = ["discovered", "persisted", "delivered"];

export function ThroughputCard({
  className,
  data,
  description = "Articles per 3-minute interval over the last 30 minutes.",
}: ThroughputCardProps) {
  const gradientId = useId();

  return (
    <ChartCard className={className} description={description} title="Throughput">
      <div className="flex flex-col gap-3">
        <ChartContainer className="aspect-auto h-56 w-full" config={throughputConfig}>
          <AreaChart accessibilityLayer data={data} margin={{ right: 12, top: 8 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-persisted)" stopOpacity={0.24} />
                <stop offset="100%" stopColor="var(--color-persisted)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="var(--foreground)"
              strokeDasharray="3 3"
              strokeOpacity={0.1}
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="label"
              minTickGap={32}
              tickLine={false}
              tickMargin={8}
            />
            <YAxis allowDecimals={false} axisLine={false} tickLine={false} width={40} />
            <ChartTooltip
              content={<ChartTooltipContent />}
              cursor={{ stroke: "var(--border-strong)", strokeDasharray: "3 3" }}
            />
            {series.map((key) => (
              <Area
                dataKey={key}
                fill={key === "persisted" ? `url(#${gradientId})` : "transparent"}
                fillOpacity={1}
                key={key}
                stroke={`var(--color-${key})`}
                strokeWidth={1.5}
                type="monotone"
              />
            ))}
          </AreaChart>
        </ChartContainer>
        <TrendLegend
          items={series.map((key) => ({
            color: throughputConfig[key].color,
            label: throughputConfig[key].label,
            value: data.reduce((sum, point) => sum + point[key], 0),
          }))}
        />
      </div>
    </ChartCard>
  );
}
