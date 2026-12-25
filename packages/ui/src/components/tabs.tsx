import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../lib/utils";

function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)}
      data-orientation={orientation}
      data-slot="tabs"
      {...props}
    />
  );
}

/** "line" is a row of pills in the page bar; the default is a round segmented switch. */
const tabsListVariants = cva(
  "group/tabs-list inline-flex h-7 w-fit items-center justify-center rounded-full text-muted-foreground group-data-vertical/tabs:flex-col",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "bg-muted p-0.5",
        line: "h-auto min-h-7 gap-2",
        /** For `SecondaryTabsList`, which adds the pill of the chosen tab. A tint, so it shows on the page, a card or the sidebar. */
        secondary: "relative h-6 bg-foreground/6",
      },
    },
  },
);

function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      className={cn(tabsListVariants({ variant }), className)}
      data-slot="tabs-list"
      data-variant={variant}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      className={cn(
        "relative inline-flex h-6 flex-none items-center justify-center gap-1.5 rounded-full border border-transparent px-2.5 py-0.5 text-xs/5 font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-out group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=default]/tabs-list:data-active:border-control-border group-data-[variant=default]/tabs-list:data-active:bg-control group-data-[variant=default]/tabs-list:data-active:shadow-control",
        "group-data-[variant=line]/tabs-list:h-7 group-data-[variant=line]/tabs-list:border-input group-data-[variant=line]/tabs-list:border-b-border-strong group-data-[variant=line]/tabs-list:bg-control group-data-[variant=line]/tabs-list:text-sm group-data-[variant=line]/tabs-list:shadow-control",
        "group-data-[variant=line]/tabs-list:data-active:border-input group-data-[variant=line]/tabs-list:data-active:bg-secondary group-data-[variant=line]/tabs-list:data-active:shadow-none",
        className,
      )}
      data-slot="tabs-trigger"
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      className={cn("flex-1 text-sm outline-none", className)}
      data-slot="tabs-content"
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants };
