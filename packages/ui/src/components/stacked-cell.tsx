import type { ReactNode } from "react";

type StackedCellProps = {
  /** What tells this row apart when two share a name: a type, a price, an email. */
  caption: ReactNode;
  children: ReactNode;
};

/** The first cell of a row: its name, with one line of context under it. */
export function StackedCell({ caption, children }: StackedCellProps) {
  return (
    <span className="flex min-w-0 flex-col *:truncate">
      {children}
      <span className="type-caption">{caption}</span>
    </span>
  );
}
