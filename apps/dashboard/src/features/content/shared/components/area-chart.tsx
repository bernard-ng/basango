"use client";

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@basango/ui/components/chart";
import { cn } from "@basango/ui/lib/utils";
import { useId } from "react";

import {
  Area,
  AreaChart as BaseAreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "#dashboard/app/components/recharts";
import { formatDate, formatNumber } from "#dashboard/app/utils/formatters";

type AreaChartPoint = { count: number; date: string };

type AreaChartProps = {
  className?: string;
  data: AreaChartPoint[];
  /** Shows only the shape of the trend, for a card in a list. */
  isCompact?: boolean;
};

const chartConfig = {
  count: { color: "var(--chart-2)", label: "Articles" },
} satisfies ChartConfig;

/** Articles per day. */
export function AreaChart({ className, data, isCompact = false }: AreaChartProps) {
  const gradientId = useId();

  return (
    <ChartContainer
      className={cn("aspect-auto w-full", isCompact ? "h-20" : "h-56", className)}
      config={chartConfig}
    >
      <BaseAreaChart
        accessibilityLayer
        data={data}
        margin={isCompact ? { bottom: 0, left: 0, right: 0, top: 4 } : { right: 12, top: 8 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-count)" stopOpacity={0.24} />
            <stop offset="100%" stopColor="var(--color-count)" stopOpacity={0} />
          </linearGradient>
        </defs>
        {isCompact ? null : (
          <CartesianGrid
            stroke="var(--foreground)"
            strokeDasharray="3 3"
            strokeOpacity={0.1}
            vertical={false}
          />
        )}
        <XAxis
          axisLine={false}
          dataKey="date"
          hide={isCompact}
          minTickGap={48}
          tickFormatter={(value) => formatDate(String(value))}
          tickLine={false}
          tickMargin={8}
        />
        <YAxis
          allowDecimals={false}
          axisLine={false}
          hide={isCompact}
          tickFormatter={(value) => formatNumber(Number(value))}
          tickLine={false}
          width={40}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(value) => formatDate(String(value), "PP", false)}
              nameKey="count"
            />
          }
          cursor={{ stroke: "var(--border-strong)", strokeDasharray: "3 3" }}
        />
        <Area
          dataKey="count"
          fill={`url(#${gradientId})`}
          fillOpacity={1}
          stroke="var(--color-count)"
          strokeWidth={1.5}
          type="monotone"
        />
      </BaseAreaChart>
    </ChartContainer>
  );
}
