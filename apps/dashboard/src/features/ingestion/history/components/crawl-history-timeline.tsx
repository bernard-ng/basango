"use client";

import { Button } from "@basango/ui/components/button";
import { CaretIcon } from "@basango/ui/components/caret-icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@basango/ui/components/dropdown-menu";
import { Kbd } from "@basango/ui/components/kbd";
import { PageActions } from "@basango/ui/components/page-toolbar-slots";
import { StatusDot } from "@basango/ui/components/status-dot";
import { cn } from "@basango/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { CheckIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { formatNumber } from "#dashboard/app/utils/formatters";

import type { IngestionRun } from "../../runs/types";
import { formatDuration } from "../../shared/ingestion-formatters";
import { ingestionStateLabels, ingestionStateTones } from "../../shared/ingestion-states";
import { crawlBarClassNames } from "../crawl-bar-tones";
import {
  createTimelineWindow,
  formatRunDate,
  getRunDurationMs,
  getRunWork,
  getTimelineBarBounds,
} from "../crawl-history-model";
import {
  CRAWL_TIMELINE_ZOOM_LEVELS,
  type CrawlTimelineZoom,
  DEFAULT_CRAWL_TIMELINE_ZOOM,
  createCrawlTimelineTicks,
  expandCrawlTimelineWindow,
  formatCrawlTimelineTick,
  getCrawlTimelineWidth,
} from "../crawl-timeline-scale";

const SOURCE_COLUMN_WIDTH = 320;

// Zoom anchoring, keyboard shortcuts, and Today navigation follow Circle's MIT-licensed
// ProjectsTimeline: https://github.com/ln-dev7/circle/blob/main/components/common/projects/projects-timeline.tsx

export type CrawlHistoryTimelineProps = {
  runs: readonly IngestionRun[];
};

export function CrawlHistoryTimeline({ runs }: CrawlHistoryTimelineProps) {
  const [nowMs, setNowMs] = useState<number>();
  const [zoom, setZoom] = useState<CrawlTimelineZoom>(DEFAULT_CRAWL_TIMELINE_ZOOM);
  const hasPositionedInitiallyRef = useRef(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const referenceMs = nowMs ?? Math.max(...runs.map((run) => new Date(run.lastSignalAt).getTime()));
  const baseTimelineWindow = createTimelineWindow(runs, referenceMs);
  const timelineWindow = expandCrawlTimelineWindow(baseTimelineWindow, zoom, referenceMs);
  const timelineWidth = getCrawlTimelineWidth(timelineWindow, zoom);
  const ticks = createCrawlTimelineTicks(timelineWindow, zoom);
  const maximumDurationMs = Math.max(...runs.map(getRunDurationMs), 1);
  const todayPosition = nowMs
    ? ((nowMs - timelineWindow.startMs) / timelineWindow.spanMs) * 100
    : -1;
  const zoomLabel = CRAWL_TIMELINE_ZOOM_LEVELS.find((level) => level.id === zoom)?.label;
  const showsNow = nowMs !== undefined && todayPosition >= 0 && todayPosition <= 100;

  useEffect(() => {
    setNowMs(Date.now());

    const timer = window.setInterval(() => setNowMs(Date.now()), 30_000);

    return () => window.clearInterval(timer);
  }, []);

  const setZoomLevel = useCallback(
    (nextZoom: CrawlTimelineZoom) => {
      if (nextZoom === zoom) {
        return;
      }

      const scrollArea = scrollAreaRef.current;
      const previousWidth = getCrawlTimelineWidth(timelineWindow, zoom);
      const nextWindow = expandCrawlTimelineWindow(baseTimelineWindow, nextZoom, referenceMs);
      const nextWidth = getCrawlTimelineWidth(nextWindow, nextZoom);

      setZoom(nextZoom);

      if (!scrollArea) {
        return;
      }

      const centerInTimeline =
        scrollArea.scrollLeft + scrollArea.clientWidth / 2 - SOURCE_COLUMN_WIDTH;
      const anchorRatio = Math.max(0, Math.min(1, centerInTimeline / previousWidth));
      const anchorTime = timelineWindow.startMs + anchorRatio * timelineWindow.spanMs;
      const nextAnchor = (anchorTime - nextWindow.startMs) / nextWindow.spanMs;

      window.requestAnimationFrame(() => {
        scrollArea.scrollLeft =
          SOURCE_COLUMN_WIDTH + nextAnchor * nextWidth - scrollArea.clientWidth / 2;
      });
    },
    [baseTimelineWindow, referenceMs, timelineWindow, zoom],
  );

  const scrollToToday = useCallback(() => {
    const scrollArea = scrollAreaRef.current;

    if (!scrollArea || nowMs === undefined) {
      return;
    }

    const todayOffset = ((nowMs - timelineWindow.startMs) / timelineWindow.spanMs) * timelineWidth;
    // Runs are in the past: the current time sits near the end of the view.
    const anchor = Math.max(scrollArea.clientWidth * 0.8, SOURCE_COLUMN_WIDTH + 80);

    scrollArea.scrollTo({
      behavior: "smooth",
      left: Math.max(0, SOURCE_COLUMN_WIDTH + todayOffset - anchor),
    });
  }, [nowMs, timelineWidth, timelineWindow]);

  useEffect(() => {
    if (nowMs === undefined || hasPositionedInitiallyRef.current) {
      return;
    }

    hasPositionedInitiallyRef.current = true;
    scrollToToday();
  }, [nowMs, scrollToToday]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }

      const level = CRAWL_TIMELINE_ZOOM_LEVELS.find((candidate) => {
        return candidate.shortcut.toLowerCase() === event.key.toLowerCase();
      });

      if (level) {
        setZoomLevel(level.id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setZoomLevel]);

  return (
    <div className="relative h-full min-h-0">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-40 w-px bg-border"
        style={{ left: SOURCE_COLUMN_WIDTH }}
      />
      <PageActions>
        <Button onClick={scrollToToday} size="sm" type="button" variant="outline">
          Today
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button aria-label={`Zoom: ${zoomLabel}`} size="sm" variant="outline" />}
          >
            {zoomLabel}
            <CaretIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            {CRAWL_TIMELINE_ZOOM_LEVELS.map((level) => (
              <DropdownMenuItem key={level.id} onClick={() => setZoomLevel(level.id)}>
                <span className="flex-1">{level.label}</span>
                {zoom === level.id ? <CheckIcon /> : null}
                <Kbd>{level.shortcut}</Kbd>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </PageActions>
      <div
        className="h-full overflow-auto overscroll-contain [scrollbar-gutter:stable]"
        ref={scrollAreaRef}
      >
        <div
          className="relative min-h-full min-w-max"
          style={{ width: SOURCE_COLUMN_WIDTH + timelineWidth }}
        >
          <div className="sticky top-0 z-30 flex h-9 border-b bg-background">
            <div
              className="sticky left-0 z-40 grid shrink-0 grid-cols-[minmax(0,1fr)_48px_64px] items-center gap-2 border-r bg-background px-4 font-[450] text-muted-foreground text-xs"
              style={{ width: SOURCE_COLUMN_WIDTH }}
            >
              <span>Source / agent</span>
              <span className="text-right">Work</span>
              <span className="text-right">Time</span>
            </div>
            <div className="relative shrink-0" style={{ width: timelineWidth }}>
              {ticks.map((tick, index) => (
                <span
                  className={cn(
                    "absolute bottom-2 -translate-x-1/2 whitespace-nowrap font-[450] text-2xs text-muted-foreground tabular-nums",
                    index === 0 && "translate-x-0",
                    index === ticks.length - 1 && "-translate-x-full",
                  )}
                  key={tick}
                  style={{
                    left: `${((tick - timelineWindow.startMs) / timelineWindow.spanMs) * 100}%`,
                  }}
                >
                  {formatCrawlTimelineTick(tick, zoom)}
                </span>
              ))}
              {showsNow ? (
                <span
                  className="absolute bottom-1.5 -translate-x-1/2 rounded-full bg-primary px-1.5 font-medium text-2xs text-primary-foreground"
                  style={{ left: `${todayPosition}%` }}
                >
                  Now
                </span>
              ) : null}
            </div>
          </div>

          <div
            className="pointer-events-none absolute top-9 bottom-0 z-0"
            style={{ left: SOURCE_COLUMN_WIDTH, width: timelineWidth }}
          >
            {ticks.map((tick) => (
              <span
                className="absolute inset-y-0 w-px bg-border"
                key={tick}
                style={{
                  left: `${((tick - timelineWindow.startMs) / timelineWindow.spanMs) * 100}%`,
                }}
              />
            ))}
            {showsNow ? (
              <span
                className="absolute inset-y-0 z-10 w-px bg-primary/70"
                style={{ left: `${todayPosition}%` }}
              />
            ) : null}
          </div>

          <div className="relative z-10">
            {runs.map((run) => (
              <TimelineRow
                key={run.id}
                maximumDurationMs={maximumDurationMs}
                run={run}
                timelineWidth={timelineWidth}
                timelineWindow={timelineWindow}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type TimelineRowProps = {
  maximumDurationMs: number;
  run: IngestionRun;
  timelineWindow: ReturnType<typeof createTimelineWindow>;
  timelineWidth: number;
};

function TimelineRow({ maximumDurationMs, run, timelineWindow, timelineWidth }: TimelineRowProps) {
  const durationMs = getRunDurationMs(run);
  const bounds = getTimelineBarBounds(run, timelineWindow);
  const barTone = resolveBarTone(run, durationMs / maximumDurationMs);

  return (
    <div className="group/row flex h-10 hover:bg-row-hover">
      <div
        className="sticky left-0 z-30 grid shrink-0 grid-cols-[minmax(0,1fr)_48px_64px] items-center gap-2 border-r bg-background px-4 text-sm group-hover/row:bg-[color-mix(in_oklab,var(--row-hover),var(--background))]"
        style={{ width: SOURCE_COLUMN_WIDTH }}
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
