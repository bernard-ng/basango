import { cn } from "@basango/ui/lib/utils";

import { type CrawlBarTone, crawlBarClassNames } from "../crawl-bar-tones";

const entries: readonly { label: string; tone: CrawlBarTone }[] = [
  { label: "Normal", tone: "normal" },
  { label: "Elevated", tone: "elevated" },
  { label: "High duration", tone: "slow" },
  { label: "Failed", tone: "failed" },
  { label: "Active", tone: "active" },
];

export function CrawlHistoryLegend() {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground text-xs">
      {entries.map(({ label, tone }) => (
        <li className="inline-flex items-center gap-1.5" key={tone}>
          <span
            aria-hidden="true"
            className={cn("h-2.5 w-4 rounded-sm border", crawlBarClassNames[tone])}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
