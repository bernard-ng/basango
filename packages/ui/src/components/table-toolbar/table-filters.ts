import type { ComponentType } from "react";

import type { DataTableInstance } from "../data-table";
import type { StatusTone } from "../status-dot";

export type TableFacetOption = {
  icon?: ComponentType<{ className?: string }>;
  label: string;
  /** The color of the dot of a status. */
  tone?: StatusTone;
  value: string | number;
};

export type TableFacet = {
  columnId: string;
  icon?: ComponentType<{ className?: string }>;
  multiple?: boolean;
  options: TableFacetOption[];
  title: string;
};

/** One facet shown as the pills of the page bar, with a pill for the whole list. */
export type TableViews = { allLabel: string; columnId: string; options: TableFacetOption[] };

/** A filter on an unknown column would be dropped without a word: only the columns of the table are offered. */
export function availableFilters<TData, TFilter extends { columnId: string }>(
  table: DataTableInstance<TData>,
  filters: readonly TFilter[],
) {
  const columnIds = new Set(table.getAllColumns().map((column) => column.id));

  return filters.filter((filter) => columnIds.has(filter.columnId));
}

export function selectedOption(options: TableFacetOption[], value: unknown) {
  const selected = Array.isArray(value) ? value[0] : value;

  return options.find((option) => option.value === selected);
}

/** The pills of a list, in the order they are written: the views an editor opens most come first. */
export function viewOptions<TValue extends string>(
  views: readonly (readonly [TValue, string])[],
): TableFacetOption[] {
  return views.map(([value, label]) => ({ label, value }));
}
