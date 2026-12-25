import { ArrowRightIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import type { ReactNode } from "react";

import { formatSignedPercent } from "../lib/format";
import { cn } from "../lib/utils";
import { CardFrame } from "./card-frame";
import { Skeleton } from "./skeleton";

type MetricStripProps = {
  children: ReactNode;
  /** How many figures share a line when there is room. */
  columns?: 3 | 4;
};

type MetricStripItemProps = {
  /** A small chart, beside the figure. */
  chart?: ReactNode;
  /** The change in words, when it is not a percentage: "+2" or "+1 pt". */
  changeLabel?: string;
  description?: string;
  /** A rise is bad news, such as rejected payments. */
  isAdverse?: boolean;
  /** The change is neither good nor bad news. */
  isNeutral?: boolean;
  title: string;
  /** The change against the previous period, in percent unless `changeLabel` says otherwise. */
  trend?: number;
  value: string;
};

const stripColumns = {
  3: "@xl/main:grid-cols-3",
  4: "@xl/main:grid-cols-2 @4xl/main:grid-cols-4",
} as const;

/** Key figures in one card, separated by thin lines. */
export function MetricStrip({ children, columns = 3 }: MetricStripProps) {
  return (
    <CardFrame className="overflow-hidden">
      {/* Each cell draws its top and left lines; the first ones hide under the edge of the card. */}
      <dl
        className={cn(
          "-mt-(--default-border-width) -ml-(--default-border-width) grid grid-cols-1 *:border-t *:border-l",
          stripColumns[columns],
        )}
      >
        {children}
      </dl>
    </CardFrame>
  );
}

export function MetricStripItem({
  changeLabel,
  chart,
  description,
  isAdverse = false,
  isNeutral = false,
  title,
  trend,
  value,
}: MetricStripItemProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 px-4 py-3.5">
      <dt className="truncate text-muted-foreground text-xs">{title}</dt>
      <dd className="flex items-end justify-between gap-3">
        <span className="font-semibold text-2xl tabular-nums tracking-tight">{value}</span>
        {chart}
      </dd>
      <dd className="flex items-center gap-1 text-2xs text-muted-foreground">
        {trend !== undefined ? (
          <MetricTrend
            label={changeLabel ?? formatSignedPercent(trend)}
            tone={isNeutral || trend === 0 ? "neutral" : trend > 0 !== isAdverse ? "good" : "bad"}
            trend={trend}
          />
        ) : null}
        {description ? <span className="truncate">{description}</span> : null}
      </dd>
    </div>
  );
}

export function MetricStripItemSkeleton() {
  return (
    <div className="flex flex-col gap-1.5 px-4 py-3.5">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-4 w-36" />
    </div>
  );
}

type MetricTrendProps = { label: string; tone: "bad" | "good" | "neutral"; trend: number };

const toneClassNames = {
  bad: "text-danger-strong",
  good: "text-success-strong",
  neutral: "text-muted-foreground",
} as const;

function MetricTrend({ label, tone, trend }: MetricTrendProps) {
  const Icon = tone === "neutral" ? ArrowRightIcon : trend > 0 ? TrendingUpIcon : TrendingDownIcon;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 font-medium tabular-nums",
        toneClassNames[tone],
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  );
}
