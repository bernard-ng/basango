import type { ComponentProps } from "react";

import { fieldClassName } from "../lib/field-styles";
import { cn } from "../lib/utils";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        fieldClassName,
        "flex field-sizing-content min-h-16 w-full px-3 py-2",
        className,
      )}
      data-slot="textarea"
      {...props}
    />
  );
}

export { Textarea };
