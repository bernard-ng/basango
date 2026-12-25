import type { ComponentProps } from "react";

import { cn } from "../lib/utils";
import { CardFrame } from "./card-frame";

/** Records in one card, separated by lines. Its children are `CardListRow`. */
export function CardList({ className, ...props }: ComponentProps<"ul">) {
  return (
    <CardFrame className={cn("flex flex-col divide-y", className)} render={<ul {...props} />} />
  );
}

/**
 * One record of the card. A row that holds a link answers to the pointer; when the link is a `RecordLink`, the
 * whole row opens it. Its buttons then need `relative z-1` to stay above the link.
 */
export function CardListRow({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      className={cn(
        "relative flex min-w-0 items-center gap-3 px-4 py-3 transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl has-data-popup-open:bg-(--row-hover) has-[a]:focus-within:bg-(--row-hover) has-[a]:hover:bg-(--row-hover)",
        className,
      )}
      {...props}
    />
  );
}
