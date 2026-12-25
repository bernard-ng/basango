"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import {
  MetricStrip,
  MetricStripItem,
  MetricStripItemSkeleton,
} from "@basango/ui/components/metric-strip";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";
import { formatNumber } from "#dashboard/app/utils/formatters";
import { deltaTrend } from "#dashboard/features/content/shared/utils/delta-trend";

type DashboardOverview = RouterOutputs["reports"]["getDashboardOverview"];

const metrics: readonly { key: keyof DashboardOverview; title: string }[] = [
  { key: "articles", title: "Articles" },
  { key: "sources", title: "Sources" },
  { key: "users", title: "Users" },
];

export function OverviewMetrics() {
  const trpc = useTRPC();
  const { data } = useQuery(trpc.reports.getDashboardOverview.queryOptions());

  return (
    <MetricStrip>
      {metrics.map(({ key, title }) =>
        data ? (
          <MetricStripItem
            description="vs previous 30 days"
            key={key}
            title={title}
            trend={deltaTrend(data[key].delta)}
            value={formatNumber(data[key].total)}
          />
        ) : (
          <MetricStripItemSkeleton key={key} />
        ),
      )}
    </MetricStrip>
  );
}
