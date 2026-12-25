import { cn } from "../lib/utils";

type CaretIconProps = { className?: string };

/** The small solid triangle beside a heading that folds. The parent turns it when it closes. */
export function CaretIcon({ className }: CaretIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-2 fill-current transition-transform duration-150", className)}
      viewBox="0 0 8 8"
    >
      <path d="M1 2.5h6L4 6z" />
    </svg>
  );
}
