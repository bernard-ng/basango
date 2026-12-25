import type { ComponentProps } from "react";

import { cn } from "../../lib/utils";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table";

/*
 * A list rests on the page: no card around it and no line between its rows. `components.css` draws the highlight behind
 * a row, shares the room between the columns and hides the controls of the rows that are not under the pointer.
 */

/** A line closes the head. On a page that is only a table, it goes from edge to edge like the one of the bar. */
export function DataTableHead({ className, ...props }: ComponentProps<typeof TableHeader>) {
  return (
    <TableHeader
      className={cn(
        "sticky top-0 z-10 bg-background after:absolute after:inset-x-0 after:bottom-0 after:h-[0.5px] after:bg-border in-[main>[data-slot=data-table]]:after:-inset-x-2 [&_tr]:border-0",
        className,
      )}
      {...props}
    />
  );
}

/** A little room keeps the block of a hovered first row off the line of the head. */
export function DataTableBody({ className, ...props }: ComponentProps<typeof TableBody>) {
  return (
    <TableBody className={cn("bg-background before:table-row before:h-1", className)} {...props} />
  );
}

export function DataTableRow({ className, ...props }: ComponentProps<typeof TableRow>) {
  return (
    <TableRow
      className={cn(
        "relative isolate border-0 hover:bg-transparent has-aria-expanded:bg-transparent data-[state=selected]:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

// The box that selects a row has its own narrow place at the start of the row.
const columnClassName =
  "data-[align=end]:text-end data-[align=end]:tabular-nums has-data-[slot=checkbox]:w-px has-data-[slot=checkbox]:pl-3 [&:has([role=checkbox])]:pr-1 [[data-width]~&]:pl-4";

export function DataTableHeadCell({ className, ...props }: ComponentProps<typeof TableHead>) {
  return (
    <TableHead
      className={cn(
        "h-8 px-2 font-[450] text-muted-foreground text-xs/5",
        columnClassName,
        className,
      )}
      {...props}
    />
  );
}

/** Two texts to compare start on the same line. */
export function DataTableCell({ className, ...props }: ComponentProps<typeof TableCell>) {
  return (
    <TableCell
      className={cn(
        "h-11 px-2 py-1.5 has-data-[slot=compared-text]:py-2.5 has-data-[slot=compared-text]:align-top",
        columnClassName,
        className,
      )}
      {...props}
    />
  );
}
