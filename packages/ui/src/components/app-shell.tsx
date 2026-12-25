import type { CSSProperties, ReactNode } from "react";

import { cn } from "../lib/utils";
import { PageToolbarSlotsProvider } from "./page-toolbar-slots";
import { Sidebar, SidebarInset, SidebarProvider } from "./sidebar";

const sidebarStyle = { "--sidebar-width": "15.25rem" } as CSSProperties;

type AppShellProps = { children: ReactNode };

type AppSidebarProps = { children: ReactNode };

type AppShellContentProps = {
  children: ReactNode;
  className?: string;
  /** The first bar of the panel. */
  header: ReactNode;
};

/** The frame of a signed-in page: a sidebar on the background of the window, and one panel beside it. */
export function AppShell({ children }: AppShellProps) {
  return (
    <SidebarProvider
      mobileCloseLabel="Close navigation"
      mobileDescription="Open the pages of the application."
      mobileTitle="Main navigation"
      style={sidebarStyle}
    >
      {children}
    </SidebarProvider>
  );
}

export function AppSidebar({ children }: AppSidebarProps) {
  return (
    <Sidebar className="p-0" collapsible="offcanvas" variant="inset">
      {children}
    </Sidebar>
  );
}

export function AppShellContent({ children, className, header }: AppShellContentProps) {
  return (
    <SidebarInset
      className={cn(
        "min-w-0 overflow-clip border shadow-control [--surface-sticky-offset:var(--app-banner-height)]",
        // What sticks in the page stops under `PageToolbar`, which is 2.75rem high.
        "md:has-[[data-slot=page-toolbar]_:is(a,button)]:[--surface-sticky-offset:calc(var(--app-banner-height)+2.75rem)]",
      )}
    >
      <PageToolbarSlotsProvider>
        {header}
        <div className={cn("@container/main flex w-full min-w-0 flex-1 flex-col", className)}>
          {children}
        </div>
      </PageToolbarSlotsProvider>
    </SidebarInset>
  );
}
