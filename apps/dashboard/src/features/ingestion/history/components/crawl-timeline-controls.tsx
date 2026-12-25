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
import { CheckIcon } from "lucide-react";

import { CRAWL_TIMELINE_ZOOM_LEVELS, type CrawlTimelineZoom } from "../crawl-timeline-scale";

export type CrawlTimelineControlsProps = {
  onScrollToToday: () => void;
  onZoomChange: (zoom: CrawlTimelineZoom) => void;
  zoom: CrawlTimelineZoom;
};

export function CrawlTimelineControls({
  onScrollToToday,
  onZoomChange,
  zoom,
}: CrawlTimelineControlsProps) {
  const zoomLabel = CRAWL_TIMELINE_ZOOM_LEVELS.find((level) => level.id === zoom)?.label;

  return (
    <PageActions>
      <Button onClick={onScrollToToday} size="sm" type="button" variant="outline">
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
            <DropdownMenuItem key={level.id} onClick={() => onZoomChange(level.id)}>
              <span className="flex-1">{level.label}</span>
              {zoom === level.id ? <CheckIcon /> : null}
              <Kbd>{level.shortcut}</Kbd>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </PageActions>
  );
}
