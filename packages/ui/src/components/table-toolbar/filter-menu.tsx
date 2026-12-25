import type { ReactElement } from "react";

import type { DataTableInstance } from "../data-table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../dropdown-menu";
import { Kbd } from "../kbd";
import { OptionLabel } from "./option-label";
import { type TableFacet, selectedOption } from "./table-filters";

type FilterMenuProps<TData> = {
  align?: "end" | "start";
  facets: TableFacet[];
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  table: DataTableInstance<TData>;
  trigger: ReactElement;
};

/** The one menu that filters a list: a property on the first level, its values on the second. A choice applies at once. */
export function FilterMenu<TData>({
  align = "end",
  facets,
  onOpenChange,
  open,
  table,
  trigger,
}: FilterMenuProps<TData>) {
  return (
    <DropdownMenu onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align={align} className="w-60">
        <div className="-mx-1.5 mb-1.5 flex h-8 items-center justify-between border-b px-3.5 text-muted-foreground text-sm">
          Filter by
          <Kbd>F</Kbd>
        </div>
        <DropdownMenuGroup>
          {facets.map((facet) => (
            <FacetSubmenu facet={facet} key={facet.columnId} table={table} />
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type FacetSubmenuProps<TData> = { facet: TableFacet; table: DataTableInstance<TData> };

function FacetSubmenu<TData>({ facet, table }: FacetSubmenuProps<TData>) {
  const column = table.getColumn(facet.columnId);
  const selected = selectedOption(facet.options, column?.getFilterValue());
  const Icon = facet.icon;

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        {Icon ? <Icon /> : null}
        {facet.title}
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className="min-w-48">
        {facet.options.map((option) => {
          const isSelected = option === selected;

          return (
            <DropdownMenuCheckboxItem
              checked={isSelected}
              closeOnClick
              key={option.value}
              onCheckedChange={() =>
                column?.setFilterValue(isSelected ? undefined : filterValue(facet, option.value))
              }
            >
              <OptionLabel option={option} />
            </DropdownMenuCheckboxItem>
          );
        })}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

function filterValue(facet: TableFacet, value: string | number) {
  return facet.multiple === false ? value : [value];
}
