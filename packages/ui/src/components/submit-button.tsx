import type { ComponentProps } from "react";

import { cn } from "../lib/utils";
import { Button } from "./button";
import { Spinner } from "./spinner";

type SubmitButtonProps = ComponentProps<typeof Button> & {
  isSubmitting: boolean;
};

/** Sends a form. While it is sent, a spinner takes the place of the label and the button keeps its width. */
export function SubmitButton({
  children,
  className,
  disabled,
  isSubmitting,
  type = "submit",
  ...props
}: SubmitButtonProps) {
  return (
    <Button
      className={cn("relative", className)}
      disabled={isSubmitting || disabled}
      type={type}
      {...props}
    >
      <span className={cn(isSubmitting && "invisible")}>{children}</span>
      {isSubmitting ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <Spinner />
        </span>
      ) : null}
    </Button>
  );
}
