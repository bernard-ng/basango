import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/utils";
import { CardFrame } from "./card-frame";
import { CollapsibleSection } from "./collapsible-section";

type PropertyPanelProps = {
  children: ReactNode;
  /** Stays on screen and scrolls by itself beside a long list. */
  isSticky?: boolean;
  label: string;
};

type PropertyPanelCardProps = { children: ReactNode; title: string };

type PropertyCardProps = {
  children: ReactNode;
  /** Buttons that change these properties. */
  footer?: ReactNode;
  title: string;
};

type PropertyProps = { children: ReactNode; label: string };

/** The right panel of a page: one floating card for each group of properties or filters. */
export function PropertyPanel({ children, isSticky = false, label }: PropertyPanelProps) {
  return (
    <aside
      aria-label={label}
      className={cn(
        "flex w-full shrink-0 flex-col gap-2 pb-8 @4xl/main:w-(--panel-width)",
        // The space at the end clears the scroll buttons, even before the page scrolls, when the bars push the panel down.
        isSticky &&
          "[scrollbar-width:thin] @4xl/main:sticky @4xl/main:pb-38 @4xl/main:top-[calc(var(--surface-sticky-offset)+0.5rem)] @4xl/main:max-h-[calc(100svh-var(--surface-sticky-offset)-0.5rem)] @4xl/main:overflow-y-auto @4xl/main:overscroll-contain",
      )}
      data-slot="property-panel"
    >
      {children}
    </aside>
  );
}

/** One floating card of the panel. It folds under its title. */
export function PropertyPanelCard({ children, title }: PropertyPanelCardProps) {
  return (
    <CardFrame
      className="pt-1 open:pb-2 not-open:pb-1"
      render={
        <CollapsibleSection headingClassName="mx-3 h-9" title={title}>
          {children}
        </CollapsibleSection>
      }
    />
  );
}

export function PropertyCard({ children, footer, title }: PropertyCardProps) {
  return (
    <PropertyPanelCard title={title}>
      <dl className="flex flex-col px-3">{children}</dl>
      {footer ? <div className="flex flex-wrap gap-2 px-3 pt-2 pb-1">{footer}</div> : null}
    </PropertyPanelCard>
  );
}

export function Property({ children, label }: PropertyProps) {
  return (
    <div className="flex min-h-9 items-center gap-2 py-1 text-sm">
      <dt className="w-28 shrink-0 truncate text-muted-foreground" title={label}>
        {label}
      </dt>
      <dd className="min-w-0 flex-1 break-words">{children}</dd>
    </div>
  );
}

/** A property nobody filled in. */
export function EmptyProperty({ children = "Not provided" }: { children?: ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

/** A link among the values of a property card. The router link goes in `render`. */
export function PropertyLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: {
      className: cn(
        "underline decoration-border-strong underline-offset-3 transition-colors duration-150 hover:decoration-current",
        className,
      ),
      ...props,
    },
    render,
  });
}

/** A link of a panel card that lists pages. The current one carries `aria-current="page"`. */
export function PropertyPanelLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: {
      className: cn(
        "flex min-h-8 items-center rounded-lg px-2 py-1 text-muted-foreground text-sm outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground",
        className,
      ),
      ...props,
    },
    render,
  });
}
