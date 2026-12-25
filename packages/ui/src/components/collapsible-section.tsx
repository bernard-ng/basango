import type { ReactNode } from "react";

import { formatNumber } from "../lib/format";
import { cn } from "../lib/utils";
import { CaretIcon } from "./caret-icon";

type CollapsibleSectionProps = {
  children: ReactNode;
  className?: string;
  /** How many records the section holds, when it is known. */
  count?: number;
  headingClassName?: string;
  title: string;
};

/** A part of a record that folds under its heading. It is open at first and works without a script. */
export function CollapsibleSection({
  children,
  className,
  count,
  headingClassName,
  title,
}: CollapsibleSectionProps) {
  return (
    <details className={cn("group/section", className)} open>
      <summary
        className={cn(
          "flex w-fit cursor-pointer select-none list-none items-center gap-1.5 rounded-md font-medium text-muted-foreground text-sm outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden",
          headingClassName,
        )}
      >
        <h2>{title}</h2>
        <CaretIcon className="group-not-open/section:-rotate-90" />
        {count === undefined ? null : (
          <span className="ml-1 font-normal text-xs tabular-nums">{formatNumber(count)}</span>
        )}
      </summary>
      {children}
    </details>
  );
}
