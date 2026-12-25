import type { ComponentProps } from "react";

import { cn } from "../lib/utils";

/**
 * Says in one line that a section, a dialog or a side panel has nothing to show, or could not load it.
 * A page or a table uses `EmptyState`, which has the same frame.
 */
export function EmptyNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "flex min-h-16 w-full items-center justify-center text-balance rounded-xl border-[1px] border-border-strong border-dashed px-4 py-3 text-center text-muted-foreground text-sm",
        className,
      )}
      data-slot="empty-note"
      {...props}
    />
  );
}
