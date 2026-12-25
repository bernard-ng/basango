import { PageHeader } from "@basango/ui/components/page-header";
import {
  PageBackLink,
  PageToolbar,
  PageToolbarActions,
  ToolbarIconButton,
} from "@basango/ui/components/page-toolbar";
import { usePageLabel } from "@basango/ui/components/page-toolbar-slots";
import {
  PanelPage,
  PanelPageAside,
  PanelPageBody,
  PanelPageContent,
  PanelPageTrigger,
} from "@basango/ui/components/panel-page";
import { PillGroup, type PillOption } from "@basango/ui/components/pill-group";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ExternalLinkIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";
import { ArticlesFeed } from "#dashboard/features/content/articles/components/articles-feed";
import { IngestionRunsTable } from "#dashboard/features/ingestion/runs/components/ingestion-runs-table";

import { CategoryDistributionChart } from "../components/category-distribution-chart";
import { SourceProperties } from "../components/source-properties";
import { SourcePublicationsCard } from "../components/source-publications-card";
import { SourceDeleteDialog } from "../dialogs/source-delete-dialog";
import { SourceEditDialog } from "../dialogs/source-edit-dialog";

type SourceSection = "articles" | "ingestion" | "overview";

type SourceDetailsPageProps = {
  sourceId: string;
};

const sections: readonly PillOption<SourceSection>[] = [
  { label: "Overview", value: "overview" },
  { label: "Articles", value: "articles" },
  { label: "Ingestion", value: "ingestion" },
];

export function SourceDetailsPage({ sourceId }: SourceDetailsPageProps) {
  const trpc = useTRPC();
  const { data: source } = useSuspenseQuery(trpc.sources.getById.queryOptions({ id: sourceId }));
  const [section, setSection] = useState<SourceSection>("overview");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const name = source.displayName ?? source.name;

  usePageLabel(name);

  return (
    <PanelPage>
      <PageToolbar>
        <PageBackLink render={<Link to="/sources" />}>Back to sources</PageBackLink>
        <PillGroup
          label="Sections of the source"
          onChange={setSection}
          options={sections}
          value={section}
        />
        <PageToolbarActions panel={<PanelPageTrigger name="the properties" />}>
          <ToolbarIconButton
            label="Visit website"
            nativeButton={false}
            render={<a href={source.url} rel="noreferrer" target="_blank" />}
          >
            <ExternalLinkIcon />
          </ToolbarIconButton>
          <ToolbarIconButton label="Edit source" onClick={() => setIsEditOpen(true)} type="button">
            <PencilIcon />
          </ToolbarIconButton>
          <ToolbarIconButton
            className="hover:text-danger-strong"
            label="Delete source"
            onClick={() => setIsDeleteOpen(true)}
            type="button"
          >
            <Trash2Icon />
          </ToolbarIconButton>
        </PageToolbarActions>
      </PageToolbar>
      <PanelPageBody>
        <PanelPageContent>
          <PageHeader
            description={source.description ?? "A publication Basango monitors and collects."}
            title={name}
          />
          {section === "overview" ? (
            <>
              <SourcePublicationsCard sourceId={source.id} />
              <CategoryDistributionChart sourceId={source.id} />
            </>
          ) : null}
          {section === "articles" ? <ArticlesFeed sourceId={source.id} /> : null}
          {section === "ingestion" ? (
            <IngestionRunsTable
              realtime={false}
              sourceId={source.name}
              tableId={`source.${source.id}.ingestion-runs`}
            />
          ) : null}
        </PanelPageContent>
        <PanelPageAside>
          <SourceProperties source={source} />
        </PanelPageAside>
      </PanelPageBody>

      <SourceDeleteDialog onOpenChange={setIsDeleteOpen} open={isDeleteOpen} source={source} />
      <SourceEditDialog onOpenChange={setIsEditOpen} open={isEditOpen} source={source} />
    </PanelPage>
  );
}
