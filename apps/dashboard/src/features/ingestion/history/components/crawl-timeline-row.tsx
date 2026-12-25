import { StatusDot } from "@basango/ui/components/status-dot";
import { cn } from "@basango/ui/lib/utils";
import { Link } from "@tanstack/react-router";

import { formatNumber } from "#dashboard/app/utils/formatters";

import type { IngestionRun } from "../../runs/types";
import { formatDuration } from "../../shared/ingestion-formatters";
import { ingestionStateLabels, ingestionStateTones } from "../../shared/ingestion-states";
import { crawlBarClassNames } from "../crawl-bar-tones";
import {
  type CrawlTimelineWindow,
  formatRunDate,
  getRunDurationMs,
  getRunWork,
  getTimelineBarBounds,
} from "../crawl-history-model";
import { CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH } from "../crawl-timeline-scale";

export type CrawlTimelineRowProps = {
  maximumDurationMs: number;
  run: IngestionRun;
  timelineWindow: CrawlTimelineWindow;
  timelineWidth: number;
};

export function CrawlTimelineRow({
  maximumDurationMs,
  run,
  timelineWindow,
  timelineWidth,
}: CrawlTimelineRowProps) {
  const durationMs = getRunDurationMs(run);
  const bounds = getTimelineBarBounds(run, timelineWindow);
  const barTone = resolveBarTone(run, durationMs / maximumDurationMs);

  return (
    <div className="group/row flex h-10 hover:bg-row-hover">
      <div
        className="sticky left-0 z-30 grid shrink-0 grid-cols-[minmax(0,1fr)_48px_64px] items-center gap-2 border-r bg-background px-4 text-sm group-hover/row:bg-[color-mix(in_oklab,var(--row-hover),var(--background))]"
        style={{ width: CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH }}
      >
        <StatusDot className="min-w-0" tone={ingestionStateTones[run.state]}>
          <Link
            className="truncate font-medium text-sm hover:underline"
            params={{ runId: run.id }}
            title={`${run.sourceId} · ${run.agentId} · ${ingestionStateLabels[run.state]}`}
            to="/runs/$runId"
          >
            {run.sourceId}
          </Link>
        </StatusDot>
        <span className="text-right text-xs tabular-nums">{formatNumber(getRunWork(run))}</span>
        <span className="text-right text-muted-foreground text-xs tabular-nums">
          {formatDuration(durationMs)}
        </span>
      </div>

      <div className="relative z-0 isolate shrink-0" style={{ width: timelineWidth }}>
        <span
          className={cn("absolute top-2.5 z-20 h-5 min-w-1.5 rounded-md border", barTone)}
          style={{ left: `${bounds.left}%`, width: `${bounds.width}%` }}
          title={`${run.sourceId} · ${run.agentId} · ${formatRunDate(run.startedAt ?? run.createdAt)} · ${formatDuration(durationMs)} · ${run.articlesDelivered} delivered`}
        />
      </div>
    </div>
  );
}

function resolveBarTone(run: IngestionRun, durationRatio: number): string {
  if (run.state === "failed") {
    return crawlBarClassNames.failed;
  }

  if (run.state === "running" || run.state === "preparing") {
    return crawlBarClassNames.active;
  }

  if (durationRatio >= 0.7) {
    return crawlBarClassNames.slow;
  }

  return durationRatio >= 0.35 ? crawlBarClassNames.elevated : crawlBarClassNames.normal;
}
