import { useEffect, useRef } from "react";

import type { TableStore } from "../../stores/table-store";
import type { DataTableInstance } from "./data-table-contracts";

type UseDataTableSearchOptions<TData> = {
  store: Pick<TableStore, "setGlobalFilter" | "setGlobalFilterInput">;
  table: DataTableInstance<TData>;
  wait?: number;
};

/** The search of a table toolbar: the input changes at once, the query after a pause. */
export function useDataTableSearch<TData>({
  store,
  table,
  wait = 350,
}: UseDataTableSearchOptions<TData>) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function change(nextGlobalFilter: string) {
    store.setGlobalFilterInput(nextGlobalFilter);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => store.setGlobalFilter(nextGlobalFilter), wait);
  }

  function clear() {
    clearTimeout(timeoutRef.current);
    store.setGlobalFilter("");
  }

  function reset() {
    clear();
    table.resetColumnFilters();
  }

  return { change, clear, reset };
}
