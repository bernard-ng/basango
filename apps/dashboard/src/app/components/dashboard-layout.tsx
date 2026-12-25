import { AppShell, AppShellContent } from "@basango/ui/components/app-shell";
import type { ReactNode } from "react";

import { DashboardHeader } from "./dashboard-header";
import { DashboardSidebar } from "./sidebar/dashboard-sidebar";

type DashboardLayoutProps = { children: ReactNode };

/** The sidebar and the panel of a signed-in page. */
export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <AppShell>
      <DashboardSidebar />
      <AppShellContent className="gap-4 p-4" header={<DashboardHeader />}>
        {children}
      </AppShellContent>
    </AppShell>
  );
}
