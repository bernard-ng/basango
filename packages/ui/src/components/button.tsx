import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../lib/utils";

/*
 * Buttons are pills or circles, and a press moves nothing: the color answers. A footer sets `--button-height` for the
 * buttons it holds.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition duration-150 ease-out outline-none select-none focus-visible:border-primary focus-visible:shadow-none focus-visible:ring-3 focus-visible:ring-ring-soft disabled:pointer-events-none disabled:opacity-40 data-disabled:opacity-40 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    compoundVariants: [
      {
        class:
          "text-muted-foreground hover:text-foreground aria-expanded:text-foreground aria-pressed:text-foreground",
        size: ["icon", "icon-lg", "icon-sm", "icon-xs"],
        variant: "outline",
      },
      {
        class: "text-muted-foreground",
        size: ["icon", "icon-lg", "icon-sm", "icon-xs"],
        variant: "ghost",
      },
      { class: "h-8 px-2.5", size: "default", variant: "link" },
      { class: "h-9 px-2.5", size: "lg", variant: "link" },
    ],
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-(--button-height,2rem) gap-1.5 px-3",
        icon: "size-8",
        "icon-lg": "size-9",
        "icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        lg: "h-(--button-height,2rem) gap-1.5 px-3",
        sm: "h-7 gap-1 px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        xs: "h-6 gap-1 px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-control hover:bg-[color-mix(in_oklab,var(--primary),black_8%)]",
        destructive:
          "bg-destructive-solid text-white hover:bg-[color-mix(in_oklab,var(--destructive-solid),black_12%)]",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
        outline:
          "border-control-border bg-control shadow-control hover:bg-control-hover hover:text-foreground not-focus-visible:aria-expanded:border-control-active-border aria-expanded:bg-control-active aria-expanded:text-foreground aria-expanded:shadow-none not-focus-visible:aria-pressed:border-control-active-border aria-pressed:bg-control-active aria-pressed:shadow-none",
        secondary:
          "border-control-border bg-control text-secondary-foreground shadow-control hover:bg-control-hover aria-expanded:text-secondary-foreground",
      },
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "lg",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ className, size, variant }))}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      {...props}
    />
  );
}

export { Button, buttonVariants };
