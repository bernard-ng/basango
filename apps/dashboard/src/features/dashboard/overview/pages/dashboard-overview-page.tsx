import { ListPage } from "@basango/ui/components/list-page";
import { PageHeader } from "@basango/ui/components/page-header";

import { OverviewMetrics } from "../components/overview-metrics";
import { PublicationTrendCard } from "../components/publication-trend-card";
import { SourceDistributionCard } from "../components/source-distribution-card";

export function DashboardOverviewPage() {
  return (
    <ListPage>
      <PageHeader
        description="Publishing activity, source coverage and the growth of the archive."
        title="Dashboard"
      />
      <OverviewMetrics />
      <div className="grid gap-3 @4xl/main:grid-cols-3">
        <PublicationTrendCard className="@4xl/main:col-span-2" />
        <SourceDistributionCard />
      </div>
    </ListPage>
  );
}
