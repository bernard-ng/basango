import { ListFilterIcon } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

import { type DataTableToolbarProps, useDataTableSearch } from "../data-table";
import { ToolbarIconButton } from "../page-toolbar";
import {
  PageActions,
  PageTableControls,
  PageTableSearch,
  useHasTableBar,
} from "../page-toolbar-slots";
import { DisplayMenu } from "./display-menu";
import { FilterChips } from "./filter-chips";
import { FilterMenu } from "./filter-menu";
import { SelectionBar } from "./selection-bar";
import { type TableFacet, type TableViews, availableFilters } from "./table-filters";
import { TableSearch } from "./table-search";
import { useTableShortcuts } from "./use-table-shortcuts";
import { ViewPills } from "./view-pills";

type TableToolbarProps<TData> = DataTableToolbarProps<TData> & {
  /** What can be done to the selected rows: small outline buttons. */
  bulkActions?: ReactNode;
  /** Round icon buttons for the page bar. */
  children?: ReactNode;
  facets?: TableFacet[];
  searchPlaceholder?: string;
  views?: TableViews;
};

const noFacets: TableFacet[] = [];

/**
 * The controls of a list. Views and page actions go to the page bar. On a page that is only a table, the search, the
 * filters and the columns join them; elsewhere they stay above the rows.
 */
export function TableToolbar<TData>({
  bulkActions,
  children,
  facets = noFacets,
  rowCount,
  searchPlaceholder = "Search",
  store,
  table,
  views,
}: TableToolbarProps<TData>) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const search = useDataTableSearch({ store, table });
  const hasTableBar = useHasTableBar();
  const tableFacets = availableFilters(table, facets).filter(
    (facet) => facet.columnId !== views?.columnId,
  );
  const hasFilters = tableFacets.length > 0;

  useTableShortcuts({
    onClearSelection: () => table.resetRowSelection(),
    onOpenFilters: () => setIsFilterOpen(hasFilters),
    searchRef,
  });

  const searchField = (
    <TableSearch
      onChange={search.change}
      onClear={search.clear}
      placeholder={searchPlaceholder}
      searchRef={searchRef}
      value={store.globalFilterInput}
    />
  );
  const controls = (
    <>
      {hasFilters ? (
        <FilterMenu
          facets={tableFacets}
          onOpenChange={setIsFilterOpen}
          open={isFilterOpen}
          table={table}
          trigger={
            <ToolbarIconButton label="Filter" shortcut={["F"]} type="button">
              <ListFilterIcon />
            </ToolbarIconButton>
          }
        />
      ) : null}
      <DisplayMenu table={table} />
    </>
  );

  return (
    <>
      {views ? <ViewPills rowCount={rowCount} table={table} views={views} /> : null}
      {children ? <PageActions>{children}</PageActions> : null}
      {hasTableBar ? (
        <>
          <PageTableSearch>{searchField}</PageTableSearch>
          <PageTableControls>{controls}</PageTableControls>
        </>
      ) : (
        <div className="-mx-2 flex items-center gap-2">
          {searchField}
          <div className="ml-auto flex items-center gap-2">{controls}</div>
        </div>
      )}
      <FilterChips facets={tableFacets} table={table} />
      {bulkActions ? <SelectionBar table={table}>{bulkActions}</SelectionBar> : null}
    </>
  );
}
