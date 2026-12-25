import { XIcon } from "lucide-react";
import type { ReactNode } from "react";

import { formatNumber } from "../../lib/format";
import type { DataTableInstance } from "../data-table";
import { ToolbarIconButton } from "../page-toolbar";

type SelectionBarProps<TData> = {
  /** What can be done to the selected rows: small outline buttons. */
  children: ReactNode;
  table: DataTableInstance<TData>;
};

/** The actions on the selected rows. It floats at the bottom of the list, so the rows do not move when a selection starts. */
export function SelectionBar<TData>({ children, table }: SelectionBarProps<TData>) {
  const count = table.getSelectedRowModel().flatRows.length;

  if (count === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none sticky bottom-6 z-30 order-last -mt-4 flex h-0 items-end justify-center">
      <div
        aria-label="Actions on the selection"
        className="fade-in-0 slide-in-from-bottom-2 pointer-events-auto flex min-h-11 animate-in flex-wrap items-center gap-2 rounded-3xl border border-popover-border bg-popover py-2 pr-2 pl-5 duration-150"
        data-slot="selection-bar"
        role="toolbar"
      >
        <span className="mr-1 whitespace-nowrap text-sm tabular-nums">
          {formatNumber(count)} selected
        </span>
        {children}
        <ToolbarIconButton
          label="Clear selection"
          onClick={() => table.resetRowSelection()}
          type="button"
          variant="ghost"
        >
          <XIcon />
        </ToolbarIconButton>
      </div>
    </div>
  );
}
