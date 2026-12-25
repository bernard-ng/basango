"use client";

import type { IngestionRun } from "../../runs/types";
import { getRunDurationMs } from "../crawl-history-model";
import {
  CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH,
  createCrawlTimelineTicks,
  getCrawlTimelinePosition,
} from "../crawl-timeline-scale";
import { useCrawlTimelineViewport } from "../hooks/use-crawl-timeline-viewport";
import { CrawlTimelineGrid, CrawlTimelineHeader } from "./crawl-timeline-axis";
import { CrawlTimelineControls } from "./crawl-timeline-controls";
import { CrawlTimelineRow } from "./crawl-timeline-row";

export type CrawlHistoryTimelineProps = {
  runs: readonly IngestionRun[];
};

export function CrawlHistoryTimeline({ runs }: CrawlHistoryTimelineProps) {
  const { nowMs, scrollAreaRef, scrollToToday, setZoomLevel, timelineWidth, timelineWindow, zoom } =
    useCrawlTimelineViewport(runs);
  const ticks = createCrawlTimelineTicks(timelineWindow, zoom);
  const maximumDurationMs = Math.max(...runs.map(getRunDurationMs), 1);
  const position =
    nowMs === undefined ? undefined : getCrawlTimelinePosition(nowMs, timelineWindow);
  const nowPosition =
    position !== undefined && position >= 0 && position <= 100 ? position : undefined;

  return (
    <div className="relative h-full min-h-0">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-40 w-px bg-border"
        style={{ left: CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH }}
      />
      <CrawlTimelineControls
        onScrollToToday={scrollToToday}
        onZoomChange={setZoomLevel}
        zoom={zoom}
      />
      <div
        className="h-full overflow-auto overscroll-contain [scrollbar-gutter:stable]"
        ref={scrollAreaRef}
      >
        <div
          className="relative min-h-full min-w-max"
          style={{ width: CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH + timelineWidth }}
        >
          <CrawlTimelineHeader
            nowPosition={nowPosition}
            ticks={ticks}
            timelineWidth={timelineWidth}
            timelineWindow={timelineWindow}
            zoom={zoom}
          />
          <CrawlTimelineGrid
            nowPosition={nowPosition}
            ticks={ticks}
            timelineWidth={timelineWidth}
            timelineWindow={timelineWindow}
          />
          <div className="relative z-10">
            {runs.map((run) => (
              <CrawlTimelineRow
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
