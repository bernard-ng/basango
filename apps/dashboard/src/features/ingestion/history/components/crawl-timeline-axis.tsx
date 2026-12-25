import { cn } from "@basango/ui/lib/utils";

import type { CrawlTimelineWindow } from "../crawl-history-model";
import {
  CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH,
  type CrawlTimelineZoom,
  formatCrawlTimelineTick,
  getCrawlTimelinePosition,
} from "../crawl-timeline-scale";

export type CrawlTimelineGridProps = {
  /** Where the current time falls, in percent. Omitted when it is off the timeline. */
  nowPosition?: number;
  ticks: readonly number[];
  timelineWidth: number;
  timelineWindow: CrawlTimelineWindow;
};

export type CrawlTimelineHeaderProps = CrawlTimelineGridProps & {
  zoom: CrawlTimelineZoom;
};

export function CrawlTimelineHeader({
  nowPosition,
  ticks,
  timelineWidth,
  timelineWindow,
  zoom,
}: CrawlTimelineHeaderProps) {
  return (
    <div className="sticky top-0 z-30 flex h-9 border-b bg-background">
      <div
        className="sticky left-0 z-40 grid shrink-0 grid-cols-[minmax(0,1fr)_48px_64px] items-center gap-2 border-r bg-background px-4 font-[450] text-muted-foreground text-xs"
        style={{ width: CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH }}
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
              left: `${getCrawlTimelinePosition(tick, timelineWindow)}%`,
            }}
          >
            {formatCrawlTimelineTick(tick, zoom)}
          </span>
        ))}
        {nowPosition !== undefined ? (
          <span
            className="absolute bottom-1.5 -translate-x-1/2 rounded-full bg-primary px-1.5 font-medium text-2xs text-primary-foreground"
            style={{ left: `${nowPosition}%` }}
          >
            Now
          </span>
        ) : null}
      </div>
    </div>
  );
}

/** The vertical lines behind the rows, one under each label of the header. */
export function CrawlTimelineGrid({
  nowPosition,
  ticks,
  timelineWidth,
  timelineWindow,
}: CrawlTimelineGridProps) {
  return (
    <div
      className="pointer-events-none absolute top-9 bottom-0 z-0"
      style={{ left: CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH, width: timelineWidth }}
    >
      {ticks.map((tick) => (
        <span
          className="absolute inset-y-0 w-px bg-border"
          key={tick}
          style={{
            left: `${getCrawlTimelinePosition(tick, timelineWindow)}%`,
          }}
        />
      ))}
      {nowPosition !== undefined ? (
        <span
          className="absolute inset-y-0 z-10 w-px bg-primary/70"
          style={{ left: `${nowPosition}%` }}
        />
      ) : null}
    </div>
  );
}
