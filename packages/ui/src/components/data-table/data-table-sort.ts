import type { DataTableInstance } from "./data-table-contracts";

type SortDirection = "asc" | "desc";

type SortKind = "date" | "number" | "text";

type SortOrder = {
  /** Reads the order to a person: from A to Z, latest first. */
  label: string;
  /** The order a column takes first: names from A to Z, dates from the latest, numbers from the largest. */
  isUsual: boolean;
};

const isoDatePattern = /^\d{4}-\d{2}-\d{2}/;

const orderLabels: Record<SortKind, Record<SortDirection, string>> = {
  date: { asc: "Oldest first", desc: "Newest first" },
  number: { asc: "Lowest first", desc: "Highest first" },
  text: { asc: "A–Z", desc: "Z–A" },
};

/** The rows on screen tell what a column holds. Most sortable columns are dates, so an empty one counts as dates. */
function sortKind<TData>(table: DataTableInstance<TData>, columnId: string): SortKind {
  const sample = table
    .getRowModel()
    .rows.map((row) => row.getValue(columnId))
    .find((value) => value !== null && value !== undefined);

  if (typeof sample === "number") {
    return "number";
  }

  return typeof sample === "string" && !isoDatePattern.test(sample) ? "text" : "date";
}

export function usualSortDirection<TData>(
  table: DataTableInstance<TData>,
  columnId: string,
): SortDirection {
  return sortKind(table, columnId) === "text" ? "asc" : "desc";
}

export function describeSortOrder<TData>(
  table: DataTableInstance<TData>,
  columnId: string,
  direction: SortDirection,
): SortOrder {
  return {
    isUsual: direction === usualSortDirection(table, columnId),
    label: orderLabels[sortKind(table, columnId)][direction],
  };
}
