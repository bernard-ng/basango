import { useCallback, useEffect, useRef, useState } from "react";

import type { IngestionRun } from "../../runs/types";
import { createTimelineWindow } from "../crawl-history-model";
import {
  CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH,
  CRAWL_TIMELINE_ZOOM_LEVELS,
  type CrawlTimelineZoom,
  DEFAULT_CRAWL_TIMELINE_ZOOM,
  expandCrawlTimelineWindow,
  getCrawlTimelineWidth,
} from "../crawl-timeline-scale";

// Zoom anchoring, keyboard shortcuts, and Today navigation follow Circle's MIT-licensed
// ProjectsTimeline: https://github.com/ln-dev7/circle/blob/main/components/common/projects/projects-timeline.tsx

/** The part of time on screen: its zoom, its scroll position, and the current time, which moves on. */
export function useCrawlTimelineViewport(runs: readonly IngestionRun[]) {
  const [nowMs, setNowMs] = useState<number>();
  const [zoom, setZoom] = useState<CrawlTimelineZoom>(DEFAULT_CRAWL_TIMELINE_ZOOM);
  const hasPositionedInitiallyRef = useRef(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const referenceMs = nowMs ?? Math.max(...runs.map((run) => new Date(run.lastSignalAt).getTime()));
  const baseTimelineWindow = createTimelineWindow(runs, referenceMs);
  const timelineWindow = expandCrawlTimelineWindow(baseTimelineWindow, zoom, referenceMs);
  const timelineWidth = getCrawlTimelineWidth(timelineWindow, zoom);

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
        scrollArea.scrollLeft + scrollArea.clientWidth / 2 - CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH;
      const anchorRatio = Math.max(0, Math.min(1, centerInTimeline / previousWidth));
      const anchorTime = timelineWindow.startMs + anchorRatio * timelineWindow.spanMs;
      const nextAnchor = (anchorTime - nextWindow.startMs) / nextWindow.spanMs;

      window.requestAnimationFrame(() => {
        scrollArea.scrollLeft =
          CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH + nextAnchor * nextWidth - scrollArea.clientWidth / 2;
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
    const anchor = Math.max(scrollArea.clientWidth * 0.8, CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH + 80);

    scrollArea.scrollTo({
      behavior: "smooth",
      left: Math.max(0, CRAWL_TIMELINE_SOURCE_COLUMN_WIDTH + todayOffset - anchor),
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

  return {
    nowMs,
    scrollAreaRef,
    scrollToToday,
    setZoomLevel,
    timelineWidth,
    timelineWindow,
    zoom,
  };
}
