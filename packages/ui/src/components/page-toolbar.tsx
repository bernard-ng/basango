import { useRender } from "@base-ui/react/use-render";
import { ArrowLeftIcon } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../lib/utils";
import { Button } from "./button";
import { PageToolbarSlot, useHasTableBar } from "./page-toolbar-slots";
import { ShortcutKeys } from "./shortcut-keys";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

type PageToolbarProps = {
  /** The way back and the parts of the page, then `PageToolbarActions`. */
  children?: ReactNode;
};

type PageToolbarActionsProps = {
  /** Round icon buttons. */
  children?: ReactNode;
  /** What changes the view, last in the bar: the `PanelPageTrigger`, or the period of a list. */
  panel?: ReactNode;
};

/**
 * The second bar of the page header. It must come first in a page: it cancels the padding of the content area. It takes no
 * room on a page that has nothing to put in it. In the application frame it stays on screen while the page scrolls, except
 * on a phone, where its content can take several lines.
 */
export function PageToolbar({ children }: PageToolbarProps) {
  const hasTable = useHasTableBar();

  return (
    <div
      className={cn(
        "group/bar -mx-4 -mt-4 flex min-h-11 flex-wrap items-center gap-2 p-2",
        "md:in-data-[slot=sidebar-inset]:sticky md:in-data-[slot=sidebar-inset]:top-(--app-banner-height) md:in-data-[slot=sidebar-inset]:z-20 md:in-data-[slot=sidebar-inset]:bg-background",
        !hasTable && "not-has-[a,button]:hidden",
      )}
      data-slot="page-toolbar"
    >
      {children}
    </div>
  );
}

/**
 * The actions of the page, on the right of the bar. It also holds the places that a component deep in the page fills with
 * `PageViews`, `PageActions`, `PageTableSearch` and `PageTableControls`: without it, they show nothing.
 */
export function PageToolbarActions({ children, panel }: PageToolbarActionsProps) {
  const hasTable = useHasTableBar();

  return (
    <>
      <PageToolbarSlot name="views" />
      {hasTable ? (
        <div className="flex min-w-28 flex-1 group-has-[fieldset]/bar:justify-end">
          <PageToolbarSlot name="search" />
        </div>
      ) : null}
      <div className="ml-auto flex items-center gap-2">
        {hasTable ? <PageToolbarSlot name="controls" /> : null}
        <PageToolbarSlot name="actions" />
        {children}
        {panel}
      </div>
    </>
  );
}

type ToolbarIconButtonProps = Omit<ComponentProps<typeof Button>, "aria-label" | "size"> & {
  label: string;
  /** The keys that do the same, for the tooltip. "mod" is Command on a Mac and Control elsewhere. */
  shortcut?: readonly string[];
};

export function ToolbarIconButton({
  className,
  label,
  shortcut,
  variant = "outline",
  ...props
}: ToolbarIconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            className={cn("text-muted-foreground aria-pressed:text-foreground", className)}
            size="icon-sm"
            variant={variant}
            {...props}
          />
        }
      />
      <TooltipContent side="bottom">
        {label}
        {shortcut ? <ShortcutKeys keys={shortcut} /> : null}
      </TooltipContent>
    </Tooltip>
  );
}

/** Says that what the button controls is no longer the default. The button must be `relative`. */
export function ToolbarButtonDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-px -right-px size-1.75 rounded-full bg-primary"
    />
  );
}

type PageBackLinkProps = {
  /** Where the link goes, for the tooltip and for screen readers. */
  children: string;
  /** The router link to the page this one comes from. */
  render: ReactElement;
};

export function PageBackLink({ children, render }: PageBackLinkProps) {
  return (
    <ToolbarIconButton label={children} nativeButton={false} render={render}>
      <ArrowLeftIcon />
    </ToolbarIconButton>
  );
}

/**
 * One part of the page in the bar. A button carries `aria-pressed`, and a link, given in `render`, `aria-current="page"`
 * when it is the part on screen.
 */
export function ToolbarPill({ className, render, ...props }: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: {
      className: cn(
        "inline-flex h-7 items-center gap-2 rounded-full border border-input border-b-border-strong bg-control px-2.5 font-medium text-muted-foreground text-sm shadow-control outline-none transition-colors duration-150 hover:text-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20 aria-pressed:border-b-input aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:shadow-none aria-[current=page]:border-b-input aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground aria-[current=page]:shadow-none",
        className,
      ),
      ...(render ? {} : { type: "button" as const }),
      ...props,
    },
    render,
  });
}
