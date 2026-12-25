import type { SortingState } from "@tanstack/react-table";
import { ArrowDownWideNarrowIcon, ArrowUpNarrowWideIcon, Settings2Icon } from "lucide-react";

import { Button } from "../button";
import {
  type DataTableColumn,
  type DataTableInstance,
  describeSortOrder,
  usualSortDirection,
} from "../data-table";
import { ToolbarButtonDot, ToolbarIconButton } from "../page-toolbar";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

type DisplayMenuProps<TData> = {
  table: DataTableInstance<TData>;
};

/**
 * How a list is shown: its order and its columns. A dot on the button says that it is no longer the default. A list
 * with nothing to sort or hide has no button.
 */
export function DisplayMenu<TData>({ table }: DisplayMenuProps<TData>) {
  const columns = table.getAllLeafColumns().filter((column) => column.accessorFn !== undefined);
  const sortableColumns = columns.filter((column) => column.getCanSort());
  const hideableColumns = columns.filter((column) => column.getCanHide());

  if (sortableColumns.length + hideableColumns.length === 0) {
    return null;
  }

  const defaultVisibility = table.initialState.columnVisibility;
  const isCustomized =
    !isSameSorting(table.getState().sorting, table.initialState.sorting) ||
    hideableColumns.some(
      (column) => column.getIsVisible() !== (defaultVisibility[column.id] ?? true),
    );

  return (
    <Popover>
      <PopoverTrigger
        render={
          <ToolbarIconButton className="relative" label="Display" type="button">
            <Settings2Icon />
            {isCustomized ? <ToolbarButtonDot /> : null}
          </ToolbarIconButton>
        }
      />
      <PopoverContent align="end" className="w-75 gap-0 p-0 text-xs">
        {sortableColumns.length > 0 ? (
          <OrderingField columns={sortableColumns} table={table} />
        ) : null}
        {hideableColumns.length > 0 ? (
          <div className="flex flex-col gap-2.5 px-4 pt-4 pb-3">
            <span className="font-medium text-muted-foreground">Visible columns</span>
            <div className="flex flex-wrap gap-1">
              {hideableColumns.map((column) => (
                <button
                  aria-pressed={column.getIsVisible()}
                  className="h-6 cursor-pointer rounded-full border border-control-border bg-control px-2 font-medium text-muted-foreground shadow-control outline-none transition-colors duration-100 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-pressed:border-transparent aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:shadow-none"
                  key={column.id}
                  onClick={() => column.toggleVisibility()}
                  type="button"
                >
                  {columnTitle(column)}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {isCustomized ? (
          <div className="flex justify-end border-t px-2 py-1.5">
            <Button
              onClick={() => {
                table.resetSorting();
                table.resetColumnVisibility();
              }}
              size="xs"
              type="button"
              variant="ghost"
            >
              Reset
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}

type OrderingFieldProps<TData> = {
  columns: DataTableColumn<TData>[];
  table: DataTableInstance<TData>;
};

const defaultOrder = "default";

function OrderingField<TData>({ columns, table }: OrderingFieldProps<TData>) {
  const sorting = table.getState().sorting[0];
  const items = [
    { label: "Default", value: defaultOrder },
    ...columns.map((column) => ({ label: columnTitle(column), value: column.id })),
  ];

  return (
    <div className="flex items-center gap-1 border-b px-4 pt-5 pb-3">
      <span className="mr-auto font-medium text-muted-foreground">Sort</span>
      {sorting ? (
        <SortDirectionButton
          columnId={sorting.id}
          direction={sorting.desc ? "desc" : "asc"}
          onReverse={() => table.setSorting([{ desc: !sorting.desc, id: sorting.id }])}
          table={table}
        />
      ) : null}
      <Select
        items={items}
        onValueChange={(value) => {
          if (!value || value === defaultOrder) {
            table.resetSorting();

            return;
          }

          table.setSorting([{ desc: usualSortDirection(table, value) === "desc", id: value }]);
        }}
        value={sorting?.id ?? defaultOrder}
      >
        <SelectTrigger aria-label="Sort column" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end" alignItemWithTrigger={false} data-size="sm">
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

type SortDirectionButtonProps<TData> = {
  columnId: string;
  direction: "asc" | "desc";
  onReverse: () => void;
  table: DataTableInstance<TData>;
};

function SortDirectionButton<TData>({
  columnId,
  direction,
  onReverse,
  table,
}: SortDirectionButtonProps<TData>) {
  const order = describeSortOrder(table, columnId, direction);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={`Reverse the order: ${order.label}`}
            onClick={onReverse}
            size="icon-xs"
            type="button"
            variant="ghost"
          />
        }
      >
        {order.isUsual ? <ArrowDownWideNarrowIcon /> : <ArrowUpNarrowWideIcon />}
      </TooltipTrigger>
      <TooltipContent side="bottom">{order.label}</TooltipContent>
    </Tooltip>
  );
}

function columnTitle<TData>(column: DataTableColumn<TData>) {
  const { header } = column.columnDef;

  return typeof header === "string" ? header : column.id;
}

function isSameSorting(current: SortingState, initial: SortingState): boolean {
  return (
    current.length === initial.length &&
    current.every(
      ({ desc, id }, index) => desc === initial[index]?.desc && id === initial[index].id,
    )
  );
}
