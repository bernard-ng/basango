import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon } from "lucide-react";

import { cn } from "../lib/utils";

/** Some rows are selected, not all: a dash instead of the check. An empty box keeps an edge that is easy to see. */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[3px] border-[1px] border-check-border bg-control transition-colors outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border aria-invalid:border-destructive not-data-indeterminate:aria-invalid:bg-transparent aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-transparent dark:aria-invalid:border-destructive/50 dark:not-data-indeterminate:aria-invalid:bg-input/30 dark:aria-invalid:ring-destructive/40 data-checked:border data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-indeterminate:border data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:data-indeterminate:bg-primary",
        className,
      )}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="grid place-content-center text-current transition-none data-indeterminate:before:h-0.5 data-indeterminate:before:w-2 data-indeterminate:before:rounded-[1px] data-indeterminate:before:bg-current [&>svg]:size-3 [&>svg]:stroke-3 data-indeterminate:[&>svg]:hidden"
        data-slot="checkbox-indicator"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
