import type { ComponentProps } from "react";

import { cn } from "../../lib/utils";
import { Button } from "../button";

type BulkActionButtonProps = Omit<ComponentProps<typeof Button>, "size" | "variant"> & {
  /** The action takes something away: its label is red. */
  isDestructive?: boolean;
};

export function BulkActionButton({
  className,
  isDestructive = false,
  ...props
}: BulkActionButtonProps) {
  return (
    <Button
      className={cn(isDestructive && "text-danger-strong hover:text-danger-strong", className)}
      size="sm"
      type="button"
      variant="outline"
      {...props}
    />
  );
}
