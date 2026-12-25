import type { ReactNode } from "react";

import { cn } from "../../lib/utils";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Skeleton } from "../skeleton";

type ChartCardProps = {
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  description?: ReactNode;
  isLoading?: boolean;
  title: string;
};

/** A chart and what it shows, in one card. */
export function ChartCard({
  action,
  children,
  className,
  description,
  isLoading = false,
  title,
}: ChartCardProps) {
  return (
    <Card className={cn("@container/chart-card", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardContent className="pt-1">
        {isLoading ? <Skeleton className="h-63 w-full" /> : children}
      </CardContent>
    </Card>
  );
}
