"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { CardFrame } from "@basango/ui/components/card-frame";
import { Progress } from "@basango/ui/components/progress";
import { RecordLink } from "@basango/ui/components/record-list";
import { Skeleton } from "@basango/ui/components/skeleton";
import { formatPercent } from "@basango/ui/lib/format";
import { Link } from "@tanstack/react-router";

import { formatNumber } from "#dashboard/app/utils/formatters";
import { AreaChart } from "#dashboard/features/content/shared/components/area-chart";

type SourceCardProps = {
  source: RouterOutputs["sources"]["list"]["items"][number];
};

/** One source: its recent publications and how much of its archive is collected. The whole card opens it. */
export function SourceCard({ source }: SourceCardProps) {
  const { coveragePercent } = source;
  const hasCoverage = coveragePercent !== null && coveragePercent !== undefined;

  return (
    <CardFrame
      className="relative flex min-w-0 flex-col transition-colors duration-150 focus-within:bg-row-hover hover:bg-row-hover"
      render={<article />}
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-3.5">
        <div className="min-w-0">
          <h2 className="truncate font-medium text-sm">
            <RecordLink
              className="after:rounded-xl"
              render={<Link params={{ id: source.id }} search={{}} to="/sources/$id" />}
            >
              {source.displayName ?? source.name}
            </RecordLink>
          </h2>
          <p className="truncate text-muted-foreground text-xs">{source.name}</p>
        </div>
        <p className="shrink-0 text-right">
          <span className="block font-semibold text-sm tabular-nums">
            {formatNumber(source.articles)}
          </span>
          <span className="block text-muted-foreground text-xs">articles</span>
        </p>
      </div>
      <div className="px-4 pt-3 pb-1">
        <AreaChart data={source.publications?.items ?? []} isCompact />
      </div>
      <div className="mt-auto flex flex-col gap-1.5 border-t px-4 py-3 text-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Archive coverage</span>
          <span className="font-medium tabular-nums">
            {hasCoverage ? formatPercent(coveragePercent) : "No estimate"}
          </span>
        </div>
        <Progress
          aria-label={`${source.name} archive coverage`}
          value={hasCoverage ? coveragePercent : 0}
        />
      </div>
    </CardFrame>
  );
}

export function SourceCardSkeleton() {
  return (
    <CardFrame className="flex flex-col gap-3 p-4">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-3 w-full" />
    </CardFrame>
  );
}
