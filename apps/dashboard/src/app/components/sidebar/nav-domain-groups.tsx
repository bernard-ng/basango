import { SidebarLink, SidebarSection } from "@basango/ui/components/sidebar-navigation";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ActivityIcon,
  ChartNoAxesGanttIcon,
  LayoutDashboardIcon,
  type LucideIcon,
  NewspaperIcon,
  RssIcon,
  SearchIcon,
  TagsIcon,
  UsersIcon,
} from "lucide-react";

type DomainPath =
  | "/articles"
  | "/categories"
  | "/dashboard"
  | "/ingestion"
  | "/search"
  | "/sources"
  | "/timeline"
  | "/users";

type DomainItem = {
  icon: LucideIcon;
  /** Pages that open from this one under another address. */
  relatedPaths?: readonly string[];
  title: string;
  url: DomainPath;
};

type DomainGroup = {
  items: readonly DomainItem[];
  title: string;
};

const domainGroups: readonly DomainGroup[] = [
  {
    items: [
      { icon: LayoutDashboardIcon, title: "Dashboard", url: "/dashboard" },
      {
        icon: ActivityIcon,
        relatedPaths: ["/agents", "/runs"],
        title: "Ingestion",
        url: "/ingestion",
      },
      { icon: ChartNoAxesGanttIcon, title: "Timeline", url: "/timeline" },
    ],
    title: "System",
  },
  {
    items: [
      { icon: SearchIcon, title: "Search", url: "/search" },
      { icon: RssIcon, title: "Sources", url: "/sources" },
      { icon: NewspaperIcon, title: "Articles", url: "/articles" },
      { icon: TagsIcon, title: "Categories", url: "/categories" },
    ],
    title: "Content",
  },
  {
    items: [{ icon: UsersIcon, title: "Users", url: "/users" }],
    title: "Access",
  },
];

export function NavDomainGroups() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <>
      {domainGroups.map((group) => (
        <SidebarSection isCollapsible key={group.title} title={group.title}>
          {group.items.map((item) => (
            <SidebarLink
              icon={item.icon}
              isActive={isCurrent(item, pathname)}
              key={item.url}
              render={<Link to={item.url} />}
              title={item.title}
            />
          ))}
        </SidebarSection>
      ))}
    </>
  );
}

function isCurrent({ relatedPaths = [], url }: DomainItem, pathname: string) {
  return [url, ...relatedPaths].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}
