import { formatNumber, formatPercent } from "../../lib/format";

export type Bucket = {
  /** Largest first. */
  count: number;
  key: string;
  label: string;
  /** The percentage of the whole, when the buckets do not add up to it. */
  share?: number;
};

type BreakdownListProps = {
  buckets: readonly Bucket[];
  /** The most rows to show. The smallest buckets then share the last row, named by `otherLabel`. */
  limit?: number;
  otherLabel?: string;
};

/** How a total splits: a name, its share, its count, and a bar measured against the largest one. */
export function BreakdownList({ buckets, limit, otherLabel = "Other" }: BreakdownListProps) {
  const rows = foldSmallest(buckets, limit, otherLabel);
  const total = buckets.reduce((sum, { count }) => sum + count, 0);
  const highest = Math.max(0, ...rows.map(({ count }) => count));

  return (
    <ul className="flex flex-col gap-2.5">
      {rows.map(({ count, key, label, share }) => (
        <li className="flex flex-col gap-1" key={key}>
          <div className="flex items-baseline gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate">{label}</span>
            <span className="text-muted-foreground text-xs tabular-nums">
              {formatPercent(Math.round(share ?? (total > 0 ? (count / total) * 100 : 0)))}
            </span>
            <span className="min-w-10 text-right font-medium tabular-nums">
              {formatNumber(count)}
            </span>
          </div>
          <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-foreground/25"
              style={{ width: `${highest > 0 ? (count / highest) * 100 : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Buckets come largest first; empty ones have nothing to show. */
function foldSmallest(buckets: readonly Bucket[], limit: number | undefined, otherLabel: string) {
  const filled = buckets.filter(({ count }) => count > 0);

  if (limit === undefined || filled.length <= limit) {
    return filled;
  }

  const smallest = filled.slice(limit - 1);

  return [
    ...filled.slice(0, limit - 1),
    { count: smallest.reduce((sum, { count }) => sum + count, 0), key: "other", label: otherLabel },
  ];
}
