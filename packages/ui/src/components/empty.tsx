import type { ComponentProps } from "react";

import { cn } from "../lib/utils";

/**
 * A frame of dashes, one pixel wide: half a pixel almost vanishes and loses its vertical sides on some screens. With
 * `data-size="page"` it fills a page that has one thing to say, and the panel is the frame.
 */
function Empty({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "group/empty flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-[1px] border-dashed border-border-strong p-6 text-center text-balance data-[size=page]:border-0",
        className,
      )}
      data-slot="empty"
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex max-w-sm flex-col items-center gap-2", className)}
      data-slot="empty-header"
      {...props}
    />
  );
}

function EmptyMedia({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mb-2 flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground group-data-[size=page]/empty:size-12 group-data-[tone=danger]/empty:bg-danger/14 group-data-[tone=danger]/empty:text-danger-strong group-data-[tone=success]/empty:bg-success/14 group-data-[tone=success]/empty:text-success-strong group-data-[tone=warning]/empty:bg-warning-soft group-data-[tone=warning]/empty:text-warning-strong [&_svg]:pointer-events-none [&_svg]:shrink-0 [&>svg]:size-5",
        className,
      )}
      data-slot="empty-icon"
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "font-heading text-base leading-6 font-medium tracking-tight text-foreground group-data-[size=page]/empty:text-[1.125rem]",
        className,
      )}
      data-slot="empty-title"
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <div
      className={cn(
        "type-body-muted [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      data-slot="empty-description"
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance",
        className,
      )}
      data-slot="empty-content"
      {...props}
    />
  );
}

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle };
