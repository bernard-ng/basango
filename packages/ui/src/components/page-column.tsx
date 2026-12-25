import type { ComponentProps } from "react";

import { cn } from "../lib/utils";

/** The centered column of a page that is read rather than scanned, at a comfortable line length. */
export function PageColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-[760px] flex-col gap-6 pt-2 @4xl/main:px-3",
        className,
      )}
      data-slot="page-column"
      {...props}
    />
  );
}
