import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/utils";
import { Button } from "./button";
import { Skeleton } from "./skeleton";

type RecordListProps = {
  children: ReactNode;
  className?: string;
};

type RecordListRowProps = {
  /** The menu of the row. */
  actions?: ReactNode;
  /** One line of context, after the name. It is the first thing cut when the row is narrow. */
  caption?: ReactNode;
  /** The name. When it is a `RecordLink`, the whole row opens the record. */
  children: ReactNode;
  /** States and dates, on the right. */
  details?: ReactNode;
};

type RecordListMoreProps = { className?: string; isPending: boolean; onClick: () => void };

/** The records that belong to the one on screen, one line each, without the controls of a table. */
export function RecordList({ children, className }: RecordListProps) {
  return <ul className={cn("@container/records -mx-2.5 flex flex-col", className)}>{children}</ul>;
}

export function RecordListRow({ actions, caption, children, details }: RecordListRowProps) {
  return (
    <li className="group/record relative flex h-10 items-center gap-2.5 rounded-lg pr-1.5 pl-2.5 text-sm transition-colors duration-150 focus-within:bg-(--row-hover) hover:bg-(--row-hover) has-data-popup-open:bg-(--row-hover)">
      <div className="flex min-w-0 flex-1 items-baseline gap-2">
        <span className="min-w-0 truncate font-medium">{children}</span>
        {caption ? (
          <span className="min-w-0 flex-1 truncate text-muted-foreground text-xs">{caption}</span>
        ) : null}
      </div>
      {details ? (
        <div className="flex shrink-0 items-center gap-4 text-muted-foreground text-xs">
          {details}
        </div>
      ) : null}
      {actions ? <div className="relative z-1 shrink-0">{actions}</div> : null}
    </li>
  );
}

/** The link of a name. It stretches over the row, which must be `relative`. The router link goes in `render`. */
export function RecordLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: {
      className: cn(
        "outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring/50",
        className,
      ),
      ...props,
    },
    render,
  });
}

export function RecordListMore({ className, isPending, onClick }: RecordListMoreProps) {
  return (
    <Button
      className={cn("mt-1 -ml-2.5 text-muted-foreground", className)}
      disabled={isPending}
      onClick={onClick}
      size="sm"
      variant="ghost"
    >
      Show more
    </Button>
  );
}

export function RecordListSkeleton() {
  return (
    <div aria-busy="true" className="flex h-10 items-center gap-2.5">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="ml-auto h-3 w-20" />
    </div>
  );
}
