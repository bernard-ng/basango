import { Checkbox } from "./checkbox";
import type { DataTableColumnDef } from "./data-table";

export function createSelectionColumn<TData>(id: string): DataTableColumnDef<TData> {
  return {
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getCanSelect() && row.getIsSelected()}
        className="size-3.5"
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(value === true)}
      />
    ),
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) => {
      const isAllPageRowsSelected = table.getIsAllPageRowsSelected();

      return (
        <Checkbox
          aria-label="Select all rows"
          checked={isAllPageRowsSelected}
          className="size-3.5"
          disabled={!table.getRowModel().rows.some((row) => row.getCanSelect())}
          indeterminate={!isAllPageRowsSelected && table.getIsSomePageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(value === true)}
        />
      );
    },
    id,
  };
}
