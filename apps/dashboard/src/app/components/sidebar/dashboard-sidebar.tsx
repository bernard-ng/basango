import { AppSidebar } from "@basango/ui/components/app-shell";
import { ToolbarIconButton } from "@basango/ui/components/page-toolbar";
import { SidebarContent, SidebarFooter, SidebarHeader } from "@basango/ui/components/sidebar";
import { SidebarBrand } from "@basango/ui/components/sidebar-navigation";
import { Link } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";

import { BrandMark } from "../brand-mark";
import { AccountMenu } from "./account-menu";
import { NavDomainGroups } from "./nav-domain-groups";

export function DashboardSidebar() {
  return (
    <AppSidebar>
      <SidebarHeader className="flex-row items-center justify-between gap-1 px-3 pt-4 pb-3">
        <SidebarBrand icon={<BrandMark />} name="Basango" render={<Link to="/dashboard" />} />
        <ToolbarIconButton
          className="aria-[current=page]:bg-sidebar-accent"
          label="Search articles"
          nativeButton={false}
          render={<Link activeProps={{ "aria-current": "page" }} to="/search" />}
          variant="ghost"
        >
          <SearchIcon />
        </ToolbarIconButton>
      </SidebarHeader>
      <SidebarContent className="gap-4 px-3 pt-1 pb-3">
        <NavDomainGroups />
      </SidebarContent>
      <SidebarFooter className="px-3 pt-1 pb-3">
        <AccountMenu />
      </SidebarFooter>
    </AppSidebar>
  );
}
