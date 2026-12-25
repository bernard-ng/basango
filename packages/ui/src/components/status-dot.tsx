import type { ReactNode } from "react";

import { cn } from "../lib/utils";

/** What a status means. "neutral" is for a state that is neither good nor bad news. */
export type StatusTone = "danger" | "info" | "neutral" | "success" | "warning";

const dotClassNames = {
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-ring",
  success: "bg-success",
  warning: "bg-warning",
} satisfies Record<StatusTone, string>;

type StatusDotProps = {
  children: ReactNode;
  className?: string;
  tone: StatusTone;
};

/** A status: only the dot has the color, the label keeps the color of the text. */
export function StatusDot({ children, className, tone }: StatusDotProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1.5 whitespace-nowrap align-top text-foreground text-xs",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", dotClassNames[tone])}
      />
      {children}
    </span>
  );
}
