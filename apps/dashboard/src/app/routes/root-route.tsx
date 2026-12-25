import { Outlet, useRouterState } from "@tanstack/react-router";

import { isPublicAuthPath } from "../auth/public-paths";
import { DashboardLayout } from "../components/dashboard-layout";

export { RootDocument } from "./root-document";
export { RootNotFound } from "./root-not-found";

export function RootComponent() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  if (isPublicAuthPath(pathname)) {
    return <Outlet />;
  }

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
