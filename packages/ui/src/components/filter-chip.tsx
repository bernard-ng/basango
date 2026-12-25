import { XIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "./button";

type FilterChipBarProps = {
  children: ReactNode;
  onClear: () => void;
};

type FilterChipProps = {
  onRemove: () => void;
  relation: string;
  title: string;
  value: ReactNode;
};

/** The filters in force above a list. Show it only when there is one. */
export function FilterChipBar({ children, onClear }: FilterChipBarProps) {
  return (
    <section
      aria-label="Active filters"
      className="fade-in-0 slide-in-from-top-1 flex min-h-9 animate-in flex-wrap items-center gap-2 rounded-lg bg-muted px-2 py-1 duration-150"
    >
      {children}
      <Button
        className="ml-auto text-muted-foreground"
        onClick={onClear}
        size="sm"
        type="button"
        variant="ghost"
      >
        Clear
      </Button>
    </section>
  );
}

export function FilterChip({ onRemove, relation, title, value }: FilterChipProps) {
  return (
    <span className="inline-flex h-6 min-w-0 max-w-full items-center divide-x overflow-hidden rounded-full border bg-card text-xs shadow-control">
      <span className="inline-flex h-full shrink-0 items-center px-2.5 font-medium">{title}</span>
      <span className="inline-flex h-full shrink-0 items-center px-2 text-muted-foreground">
        {relation}
      </span>
      <span className="inline-flex h-full min-w-0 items-center gap-1.5 px-2 font-medium [&_svg]:size-3.5 [&_svg]:text-muted-foreground">
        {typeof value === "string" ? <span className="truncate">{value}</span> : value}
      </span>
      <button
        aria-label={
          typeof value === "string"
            ? `Remove the filter ${title}: ${value}`
            : `Remove the filter ${title}`
        }
        className="inline-flex h-full shrink-0 items-center px-1.5 text-muted-foreground outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground"
        onClick={onRemove}
        type="button"
      >
        <XIcon className="size-3.5" />
      </button>
    </span>
  );
}
