import { Fragment, type ReactElement, type ReactNode } from "react";

import { cn } from "../lib/utils";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import { useCurrentPageLabel } from "./page-toolbar-slots";
import { ShortcutKeys } from "./shortcut-keys";
import { SidebarTrigger } from "./sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

export type AppBarItem = {
  /** Tells apart two items with the same label. */
  id: string;
  label: string;
  /** The router link to the page, unless it is the current one. */
  link?: ReactElement;
};

type AppBarProps = {
  /** Icon buttons, on the right. */
  actions?: ReactNode;
  /** The application, then the pages that lead to the current one. */
  items: readonly AppBarItem[];
};

/** The first bar of the panel: where the page is, and what acts on the whole application. */
export function AppBar({ actions, items }: AppBarProps) {
  return (
    <header className="flex min-h-11 shrink-0 items-center gap-2 border-b px-3 py-1.5">
      <NavigationTrigger />
      <AppBarBreadcrumb items={items} />
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </header>
  );
}

/** Where the page is: the application, the pages above, then the page itself, by the name of its record when it has one. */
export function AppBarBreadcrumb({ items }: Pick<AppBarProps, "items">) {
  const pageLabel = useCurrentPageLabel();

  return (
    <Breadcrumb className="min-w-0 flex-1">
      <BreadcrumbList className="flex-nowrap">
        {items.map((item, index) => {
          const isRoot = index === 0 && items.length > 1;
          const isCurrent = index === items.length - 1;

          return (
            <Fragment key={item.id}>
              {index > 0 ? (
                <BreadcrumbSeparator className={cn(index === 1 && "hidden md:block")} />
              ) : null}
              <BreadcrumbItem className={cn(isRoot && "hidden md:block", isCurrent && "min-w-0")}>
                {isCurrent ? (
                  <BreadcrumbPage className="max-w-96 truncate">
                    {pageLabel ?? item.label}
                  </BreadcrumbPage>
                ) : item.link ? (
                  <BreadcrumbLink render={item.link}>{item.label}</BreadcrumbLink>
                ) : (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function NavigationTrigger() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<SidebarTrigger aria-keyshortcuts="Meta+B Control+B" label="Toggle navigation" />}
      />
      <TooltipContent side="bottom">
        Toggle navigation
        <ShortcutKeys keys={["mod", "B"]} />
      </TooltipContent>
    </Tooltip>
  );
}
