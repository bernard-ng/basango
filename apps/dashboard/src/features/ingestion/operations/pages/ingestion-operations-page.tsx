import { ListPage } from "@basango/ui/components/list-page";
import { PageHeader } from "@basango/ui/components/page-header";
import { PageToolbar, PageToolbarActions } from "@basango/ui/components/page-toolbar";

import { IngestionRunsTable } from "../../runs/components/ingestion-runs-table";
import { ConnectionStatus } from "../components/connection-status";
import { IngestionOperations } from "../components/ingestion-operations";
import { useIngestionOverview } from "../hooks/use-ingestion-overview";

export function IngestionOperationsPage() {
  const ingestion = useIngestionOverview();

  return (
    <ListPage>
      <PageToolbar>
        <PageToolbarActions>
          <ConnectionStatus status={ingestion.connectionStatus} />
        </PageToolbarActions>
      </PageToolbar>
      <PageHeader
        description="Crawler agents, the health of the pipeline and the latest runs, in real time."
        title="Ingestion monitor"
      />
      <IngestionOperations data={ingestion.data} />
      <IngestionRunsTable isPageList />
    </ListPage>
  );
}
