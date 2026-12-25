import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { EmptyState } from "@basango/ui/components/empty-state";
import { ListFooter } from "@basango/ui/components/list-footer";
import { ListPage } from "@basango/ui/components/list-page";
import { PageHeader } from "@basango/ui/components/page-header";
import {
  PageToolbar,
  PageToolbarActions,
  ToolbarIconButton,
} from "@basango/ui/components/page-toolbar";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { PlusIcon, RssIcon } from "lucide-react";
import { useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";

import { SourceCard, SourceCardSkeleton } from "../components/source-card";
import { SourceCreateDialog } from "../dialogs/source-create-dialog";

const SOURCE_PAGE_SIZE = 9;

export function SourcesPage() {
  const trpc = useTRPC();
  const [page, setPage] = useState(1);
  const sources = useQuery({
    ...trpc.sources.list.queryOptions({ limit: SOURCE_PAGE_SIZE, page }),
    placeholderData: keepPreviousData,
  });
  const pagination = sources.data?.meta;

  return (
    <ListPage>
      <PageToolbar>
        <PageToolbarActions>
          <ToolbarIconButton
            label="Add source"
            nativeButton={false}
            render={<Link search={{ createSource: true }} to="/sources" />}
          >
            <PlusIcon />
          </ToolbarIconButton>
        </PageToolbarActions>
      </PageToolbar>
      <PageHeader description="The publications Basango monitors and collects." title="Sources" />

      {sources.isError ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to load sources</AlertTitle>
          <AlertDescription>{sources.error.message}</AlertDescription>
        </Alert>
      ) : null}

      {sources.data?.items.length === 0 ? (
        <EmptyState
          description="Add a publication to start collecting its articles."
          icon={<RssIcon />}
          title="No sources"
        />
      ) : null}

      <div className="grid gap-3 @xl/main:grid-cols-2 @4xl/main:grid-cols-3">
        {sources.isPending
          ? Array.from({ length: SOURCE_PAGE_SIZE }, (_, index) => (
              <SourceCardSkeleton key={index} />
            ))
          : sources.data?.items.map((source) => <SourceCard key={source.id} source={source} />)}
      </div>

      {pagination && pagination.total > 0 ? (
        <ListFooter
          isFetching={sources.isFetching}
          onPageChange={setPage}
          page={pagination.current}
          pageCount={pagination.pages}
          pageSize={SOURCE_PAGE_SIZE}
          total={pagination.total}
        />
      ) : null}

      <SourceCreateDialog />
    </ListPage>
  );
}
