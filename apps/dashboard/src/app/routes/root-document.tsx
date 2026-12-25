import { NavigationProgress } from "@basango/ui/components/navigation-progress";
import { HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { AppProviders } from "../providers";

type RootDocumentProps = { children: ReactNode };

export function RootDocument({ children }: RootDocumentProps) {
  const isNavigating = useRouterState({
    select: (state) => state.isLoading || state.status === "pending",
  });

  return (
    <html className="bg-background" lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <AppProviders>
          {children}
          <NavigationProgress active={isNavigating} />
        </AppProviders>
        <Scripts />
      </body>
    </html>
  );
}
