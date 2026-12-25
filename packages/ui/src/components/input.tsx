import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { fieldClassName } from "../lib/field-styles";
import { cn } from "../lib/utils";

function Input({ className, type, ...props }: ComponentProps<"input">) {
  return (
    <InputPrimitive
      className={cn(
        fieldClassName,
        "h-8 w-full min-w-0 px-3 py-1 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground disabled:pointer-events-none",
        className,
      )}
      data-slot="input"
      type={type}
      {...props}
    />
  );
}

export { Input };
