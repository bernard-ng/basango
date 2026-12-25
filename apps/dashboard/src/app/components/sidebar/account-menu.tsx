import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@basango/ui/components/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@basango/ui/components/sidebar";
import { Skeleton } from "@basango/ui/components/skeleton";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { ChevronsUpDownIcon } from "lucide-react";

import { authClient } from "#dashboard/app/auth/auth-client";
import { getPublicVersion } from "#dashboard/app/environment";
import { useUser } from "#dashboard/app/hooks/use-user";

/** The signed-in account, at the bottom of the sidebar, and the way out. */
export function AccountMenu() {
  const { isMobile } = useSidebar();
  const router = useRouter();
  const navigate = useNavigate();
  const { user } = useUser();

  async function logOut() {
    await authClient.signOut();
    await navigate({ search: {}, to: "/login" });
    await router.invalidate();
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton className="h-7 gap-1.5 rounded-lg px-1.5 font-medium text-muted-foreground data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground" />
            }
          >
            {user ? (
              <span className="min-w-0 flex-1 truncate">{user.name || user.email}</span>
            ) : (
              <span className="flex-1">
                <Skeleton aria-label="Loading the account" className="h-3 w-24" role="status" />
              </span>
            )}
            <ChevronsUpDownIcon className="size-3.5!" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-auto min-w-(--anchor-width) max-w-80"
            side={isMobile ? "bottom" : "top"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center gap-3 font-normal">
                <span className="min-w-0 flex-1 truncate" title={user?.email}>
                  {user?.email ?? "Signed out"}
                </span>
                <span className="tabular-nums">v{getPublicVersion()}</span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logOut}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
