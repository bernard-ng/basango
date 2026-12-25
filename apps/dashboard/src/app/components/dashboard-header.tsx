import { AppBar, type AppBarItem } from "@basango/ui/components/app-bar";
import { ThemeSelector } from "@basango/ui/components/theme-selector";
import { Link, useRouterState } from "@tanstack/react-router";

import type { RouteBreadcrumbItem } from "../routes/breadcrumbs";

const rootItem: RouteBreadcrumbItem = { label: "Administration", to: "/dashboard" };

export function DashboardHeader() {
  const breadcrumb = useRouterState({
    select: (state) =>
      [...state.matches].reverse().find((match) => match.staticData.breadcrumb)?.staticData
        .breadcrumb,
  });
  const items = [rootItem, ...(breadcrumb ?? [])];

  return <AppBar actions={<ThemeSelector />} items={items.map(appBarItem)} />;
}

function appBarItem({ label, to }: RouteBreadcrumbItem): AppBarItem {
  return {
    id: `${to ?? "current"}:${label}`,
    label,
    link: to ? <Link to={to} /> : undefined,
  };
}
