import { MoreHorizontalIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "../lib/utils";
import { Button } from "./button";

type PaginationProps = Omit<ComponentProps<"nav">, "aria-label"> & { label: string };

type PaginationLinkProps = Pick<
  ComponentProps<typeof Button>,
  "aria-label" | "children" | "rel" | "render"
> & {
  isActive?: boolean;
};

/** The pages of a list that a search engine reads, one link each. A list for a reader alone uses `PaginationControls`. */
export function Pagination({ className, label, ...props }: PaginationProps) {
  return (
    <nav
      aria-label={label}
      className={cn("flex w-full flex-col items-center gap-2", className)}
      {...props}
    />
  );
}

export function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex flex-wrap items-center justify-center gap-0.5", className)}
      {...props}
    />
  );
}

export function PaginationItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}

/** `render` is the router link to the page. */
export function PaginationLink({ isActive = false, ...props }: PaginationLinkProps) {
  return (
    <Button
      aria-current={isActive ? "page" : undefined}
      className={cn("min-w-7 tabular-nums", !isActive && "text-muted-foreground")}
      nativeButton={false}
      size="sm"
      variant={isActive ? "secondary" : "ghost"}
      {...props}
    />
  );
}

export function PaginationEllipsis() {
  return (
    <span
      aria-hidden="true"
      className="flex size-7 items-center justify-center text-muted-foreground"
    >
      <MoreHorizontalIcon className="size-4" />
    </span>
  );
}
