import { InboxIcon, SearchIcon } from "lucide-react";

import { Button } from "../button";
import { EmptyState } from "../empty-state";
import type { DataTableInstance } from "./data-table-contracts";

type DataTableEmptyProps<TData> = {
  emptyDescription?: string;
  emptyTitle?: string;
  table: DataTableInstance<TData>;
};

/** A list without rows. When a search or a filter hides them, it offers to reset both. */
export function DataTableEmpty<TData>({
  emptyDescription = "There is nothing to show yet.",
  emptyTitle = "No items",
  table,
}: DataTableEmptyProps<TData>) {
  const isFiltered =
    table.getState().columnFilters.length > 0 || Boolean(table.getState().globalFilter);

  if (!isFiltered) {
    return <EmptyState description={emptyDescription} icon={<InboxIcon />} title={emptyTitle} />;
  }

  function resetFilters() {
    table.setGlobalFilter("");
    table.resetColumnFilters();
  }

  return (
    <EmptyState
      description="Nothing matches the search or the filters."
      icon={<SearchIcon />}
      title="No results"
    >
      <Button onClick={resetFilters} size="sm" variant="secondary">
        Reset filters
      </Button>
    </EmptyState>
  );
}
