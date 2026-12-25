import { formatNumber } from "../../lib/format";

type TrendLegendItem = {
  color: string;
  label: string;
  /** The total over the period on screen. */
  value: number | string;
};

type TrendLegendProps = { items: readonly TrendLegendItem[] };

/** The series of a trend, each with its total over the period on screen. */
export function TrendLegend({ items }: TrendLegendProps) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {items.map(({ color, label, value }) => (
        <li className="flex items-center gap-1.5" key={label}>
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ backgroundColor: color }}
          />
          <span className="text-muted-foreground">{label}</span>
          <span className="font-medium tabular-nums">
            {typeof value === "number" ? formatNumber(value) : value}
          </span>
        </li>
      ))}
    </ul>
  );
}
