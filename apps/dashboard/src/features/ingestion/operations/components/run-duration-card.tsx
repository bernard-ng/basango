import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@basango/ui/components/chart";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { EmptyNote } from "@basango/ui/components/empty-note";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "#dashboard/app/components/recharts";

import type { LatencyPoint } from "../types";

type RunDurationCardProps = {
  className?: string;
  data: LatencyPoint[];
};

const durationConfig = {
  duration: { color: "var(--chart-2)", label: "Minutes" },
} satisfies ChartConfig;

export function RunDurationCard({ className, data }: RunDurationCardProps) {
  return (
    <ChartCard
      className={className}
      description="Minutes the latest runs took, oldest first."
      title="Run duration"
    >
      {data.length === 0 ? (
        <EmptyNote>Durations appear when a run completes.</EmptyNote>
      ) : (
        <ChartContainer className="aspect-auto h-56 w-full" config={durationConfig}>
          <BarChart accessibilityLayer data={data} margin={{ right: 12, top: 8 }} maxBarSize={20}>
            <CartesianGrid
              stroke="var(--foreground)"
              strokeDasharray="3 3"
              strokeOpacity={0.1}
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="label"
              minTickGap={24}
              tickLine={false}
              tickMargin={8}
            />
            <YAxis axisLine={false} tickLine={false} width={40} />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label, payload) =>
                    [payload?.[0]?.payload?.source, label].filter(Boolean).join(" · ")
                  }
                />
              }
              cursor={{ fill: "var(--muted)" }}
            />
            <Bar dataKey="duration" fill="var(--color-duration)" radius={3} />
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}
