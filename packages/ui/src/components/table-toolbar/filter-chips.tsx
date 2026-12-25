import { PlusIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { DataTableInstance } from "../data-table";
import { FilterChip, FilterChipBar } from "../filter-chip";
import { ToolbarIconButton } from "../page-toolbar";
import { FilterMenu } from "./filter-menu";
import { OptionLabel } from "./option-label";
import { type TableFacet, selectedOption } from "./table-filters";

type FilterChipsProps<TData> = {
  facets: TableFacet[];
  table: DataTableInstance<TData>;
};

type ActiveFilter = { columnId: string; relation: string; title: string; value: ReactNode };

/** The filters in force, one chip each. Nothing shows when the list is whole. */
export function FilterChips<TData>({ facets, table }: FilterChipsProps<TData>) {
  const filters = activeFacets(facets, table);

  if (filters.length === 0) {
    return null;
  }

  function clearFilters() {
    for (const { columnId } of filters) {
      table.getColumn(columnId)?.setFilterValue(undefined);
    }
  }

  return (
    <FilterChipBar onClear={clearFilters}>
      {filters.map((filter) => (
        <FilterChip
          key={filter.columnId}
          onRemove={() => table.getColumn(filter.columnId)?.setFilterValue(undefined)}
          relation={filter.relation}
          title={filter.title}
          value={filter.value}
        />
      ))}
      <FilterMenu
        align="start"
        facets={facets}
        table={table}
        trigger={
          <ToolbarIconButton label="Add a filter" type="button" variant="ghost">
            <PlusIcon />
          </ToolbarIconButton>
        }
      />
    </FilterChipBar>
  );
}

function activeFacets<TData>(
  facets: TableFacet[],
  table: DataTableInstance<TData>,
): ActiveFilter[] {
  return facets.flatMap((facet) => {
    const option = selectedOption(facet.options, table.getColumn(facet.columnId)?.getFilterValue());

    return option
      ? [
          {
            columnId: facet.columnId,
            relation: "is",
            title: facet.title,
            value: <OptionLabel option={option} />,
          },
        ]
      : [];
  });
}
