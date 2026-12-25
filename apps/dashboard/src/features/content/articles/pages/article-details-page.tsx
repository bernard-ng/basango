import { Badge } from "@basango/ui/components/badge";
import { DetailDocument, DetailDocumentSection } from "@basango/ui/components/detail-document";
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
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ExternalLinkIcon, Link2Icon } from "lucide-react";

import { useTRPC } from "#dashboard/app/trpc/client";
import { formatDate } from "#dashboard/app/utils/formatters";

import { ArticleBody } from "../components/article-body";
import { ArticleProperties } from "../components/article-properties";
import { copyArticleLink } from "../copy-article-link";

type ArticleDetailsPageProps = {
  articleId: string;
};

export function ArticleDetailsPage({ articleId }: ArticleDetailsPageProps) {
  const trpc = useTRPC();
  const { data: article } = useSuspenseQuery(trpc.articles.getById.queryOptions({ id: articleId }));
  const summary = article.metadata?.description ?? article.excerpt;

  usePageLabel(article.title);

  return (
    <PanelPage>
      <PageToolbar>
        <PageBackLink render={<Link to="/articles" />}>Back to articles</PageBackLink>
        <PageToolbarActions panel={<PanelPageTrigger name="the properties" />}>
          <ToolbarIconButton
            label="Copy link"
            onClick={() => copyArticleLink(article.link)}
            type="button"
          >
            <Link2Icon />
          </ToolbarIconButton>
          <ToolbarIconButton
            label="Open original"
            nativeButton={false}
            render={<a href={article.link} rel="noreferrer" target="_blank" />}
          >
            <ExternalLinkIcon />
          </ToolbarIconButton>
        </PageToolbarActions>
      </PageToolbar>
      <PanelPageBody>
        <PanelPageContent>
          <DetailDocument
            description={
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground text-sm">
                <span className="text-foreground">
                  {article.source.displayName ?? article.source.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{formatDate(article.publishedAt.toISOString(), "PPP", false)}</span>
                {article.category ? <Badge variant="outline">{article.category.name}</Badge> : null}
              </div>
            }
            title={article.title}
          >
            {article.image ? (
              <img
                alt=""
                className="max-h-96 w-full rounded-xl border object-cover"
                src={article.image}
              />
            ) : null}
            {summary ? (
              <DetailDocumentSection title="Summary">
                <p className="text-foreground-subtle text-sm leading-6">{summary}</p>
              </DetailDocumentSection>
            ) : null}
            <DetailDocumentSection title="Article">
              <ArticleBody>{article.body}</ArticleBody>
            </DetailDocumentSection>
          </DetailDocument>
        </PanelPageContent>
        <PanelPageAside>
          <ArticleProperties article={article} />
        </PanelPageAside>
      </PanelPageBody>
    </PanelPage>
  );
}
