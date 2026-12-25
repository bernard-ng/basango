type BreadcrumbTarget = "/articles" | "/dashboard" | "/ingestion" | "/sources" | "/users";

export type RouteBreadcrumbItem = {
  label: string;
  /** The page the item opens. The current page has none. */
  to?: BreadcrumbTarget;
};

export type RouteBreadcrumb = readonly RouteBreadcrumbItem[];

declare module "@tanstack/react-router" {
  // The router reads the type of `staticData` from this interface.
  interface StaticDataRouteOption {
    breadcrumb?: RouteBreadcrumb;
  }
}

const breadcrumbDomains = {
  access: { label: "Access", to: "/users" },
  content: { label: "Content", to: "/articles" },
  system: { label: "System", to: "/dashboard" },
} as const satisfies Record<string, RouteBreadcrumbItem>;

/** Where a page is: its group in the sidebar, the pages above it, then the page itself. */
export const breadcrumbs = {
  access: (...items: RouteBreadcrumb): RouteBreadcrumb => [breadcrumbDomains.access, ...items],
  content: (...items: RouteBreadcrumb): RouteBreadcrumb => [breadcrumbDomains.content, ...items],
  system: (...items: RouteBreadcrumb): RouteBreadcrumb => [breadcrumbDomains.system, ...items],
} as const;
