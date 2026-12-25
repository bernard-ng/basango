import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

import { cn } from "../../lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";
import type { DataTableColumn, DataTableInstance } from "./data-table-contracts";
import { describeSortOrder, usualSortDirection } from "./data-table-sort";

type DataTableSortToggleProps<TData, TValue> = {
  column: DataTableColumn<TData, TValue>;
  table: DataTableInstance<TData>;
  title: string;
};

/**
 * The arrow stays on the sorted column, and shows on another one when it is pointed at. It points down for the usual
 * order of the column and up for the reverse; the tooltip names the order.
 */
export function DataTableSortToggle<TData, TValue>({
  column,
  table,
  title,
}: DataTableSortToggleProps<TData, TValue>) {
  const sortedDirection = column.getIsSorted();
  const direction = sortedDirection || usualSortDirection(table, column.id);
  const order = describeSortOrder(table, column.id, direction);
  const Icon = order.isUsual ? ArrowDownIcon : ArrowUpIcon;

  return (
    <Tooltip>
      <TooltipTrigger
        className="group/sort -mx-1.5 inline-flex h-6 cursor-pointer items-center gap-1 rounded-full px-1.5 outline-none transition-colors duration-100 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        data-slot="sort-toggle"
        onClick={() =>
          column.toggleSorting(sortedDirection ? sortedDirection === "asc" : direction === "desc")
        }
        type="button"
      >
        {title}
        <Icon
          aria-hidden="true"
          className={cn(
            "size-3 shrink-0 transition-opacity duration-100",
            !sortedDirection &&
              "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100",
          )}
        />
      </TooltipTrigger>
      <TooltipContent side="bottom">{order.label}</TooltipContent>
    </Tooltip>
  );
}
