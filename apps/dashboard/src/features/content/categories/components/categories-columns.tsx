import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { StackedCell } from "@basango/ui/components/stacked-cell";
import { endAlignedColumn, halfColumn } from "@basango/ui/lib/column-meta";

import { formatNumber } from "#dashboard/app/utils/formatters";

import { type CategoryRowAction, CategoryRowActions } from "./category-row-actions";

export type ManagedCategory = RouterOutputs["categories"]["list"][number];

type CreateCategoriesColumnsOptions = {
  onAction: (action: CategoryRowAction, category: ManagedCategory) => void;
};

export function createCategoriesColumns({
  onAction,
}: CreateCategoriesColumnsOptions): DataTableColumnDef<ManagedCategory>[] {
  return [
    {
      accessorKey: "name",
      cell: ({ row }) => (
        <StackedCell caption={row.original.slug}>
          <span className="font-medium">{row.original.name}</span>
        </StackedCell>
      ),
      enableHiding: false,
      header: "Category",
      meta: halfColumn,
    },
    {
      accessorKey: "candidates",
      cell: ({ row }) => (
        <span className="block truncate" title={row.original.candidates.join(", ")}>
          {row.original.candidates.join(", ")}
        </span>
      ),
      enableSorting: false,
      header: "Candidate labels",
      meta: halfColumn,
    },
    {
      accessorKey: "weight",
      header: "Weight",
      meta: endAlignedColumn,
    },
    {
      accessorKey: "articleCount",
      cell: ({ row }) => formatNumber(row.original.articleCount),
      header: "Assigned",
      meta: endAlignedColumn,
    },
    {
      cell: ({ row }) => <CategoryRowActions category={row.original} onAction={onAction} />,
      enableHiding: false,
      enableSorting: false,
      header: "",
      id: "actions",
    },
  ];
}
