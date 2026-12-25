import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Badge } from "@basango/ui/components/badge";
import {
  EmptyProperty,
  Property,
  PropertyCard,
  PropertyLink,
  PropertyPanel,
} from "@basango/ui/components/property-panel";
import { StatusDot } from "@basango/ui/components/status-dot";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { formatDate, formatNumber } from "#dashboard/app/utils/formatters";

import { sentimentLabels, sentimentTones } from "../article-sentiment";

type Article = RouterOutputs["articles"]["getById"];

type ArticlePropertiesProps = { article: Article };

/** What Basango knows about an article, beside its text. */
export function ArticleProperties({ article }: ArticlePropertiesProps) {
  const { metadata, tokenStatistics } = article;

  return (
    <PropertyPanel label="Article properties">
      <PropertyCard title="Publication">
        <Property label="Source">
          <PropertyLink render={<Link params={{ id: article.source.id }} to="/sources/$id" />}>
            {article.source.displayName ?? article.source.name}
          </PropertyLink>
        </Property>
        <Property label="Category">{orEmpty(article.category?.name)}</Property>
        <Property label="Sentiment">
          <StatusDot tone={sentimentTones[article.sentiment]}>
            {sentimentLabels[article.sentiment]}
          </StatusDot>
        </Property>
        <Property label="Author">{orEmpty(metadata?.author)}</Property>
        <Property label="Published">{formatDateTime(article.publishedAt)}</Property>
        <Property label="Reading time">{article.readingTime ?? 0} min</Property>
      </PropertyCard>

      <PropertyCard title="Provenance">
        <Property label="Original">
          <PropertyLink
            className="line-clamp-2 break-all"
            href={article.link}
            rel="noreferrer"
            target="_blank"
          >
            {article.link}
          </PropertyLink>
        </Property>
        <Property label="Crawled">{formatDateTime(article.crawledAt)}</Property>
        <Property label="Updated">{formatDateTime(article.updatedAt)}</Property>
        <Property label="Clustered">{article.clustered ? "Yes" : "No"}</Property>
        <Property label="Source labels">
          {article.categories?.length ? (
            <span className="flex flex-wrap gap-1">
              {article.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </span>
          ) : (
            <EmptyProperty>None</EmptyProperty>
          )}
        </Property>
        <Property label="Identifier">
          <span className="break-all font-mono text-2xs">{article.id}</span>
        </Property>
        <Property label="Hash">
          <span className="break-all font-mono text-2xs">{article.hash}</span>
        </Property>
      </PropertyCard>

      <PropertyCard title="Extracted metadata">
        <Property label="Title">{orEmpty(metadata?.title)}</Property>
        <Property label="Description">{orEmpty(metadata?.description)}</Property>
        <Property label="Published">{orEmpty(metadata?.publishedAt)}</Property>
        <Property label="Updated">{orEmpty(metadata?.updatedAt)}</Property>
      </PropertyCard>

      <PropertyCard title="Tokens">
        <Property label="Total">
          <TokenCount value={tokenStatistics?.total} />
        </Property>
        <Property label="Title">
          <TokenCount value={tokenStatistics?.title} />
        </Property>
        <Property label="Body">
          <TokenCount value={tokenStatistics?.body} />
        </Property>
        <Property label="Excerpt">
          <TokenCount value={tokenStatistics?.excerpt} />
        </Property>
        <Property label="Categories">
          <TokenCount value={tokenStatistics?.categories} />
        </Property>
      </PropertyCard>
    </PropertyPanel>
  );
}

function TokenCount({ value }: { value?: number }) {
  return <span className="tabular-nums">{formatNumber(value)}</span>;
}

function orEmpty(value: string | null | undefined): ReactNode {
  return value || <EmptyProperty />;
}

function formatDateTime(value: Date | null | undefined): ReactNode {
  return value ? formatDate(value.toISOString(), "PPp", false) : <EmptyProperty>—</EmptyProperty>;
}
