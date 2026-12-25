"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { CardList, CardListRow } from "@basango/ui/components/card-list";
import { EmptyState } from "@basango/ui/components/empty-state";
import { ListFooter } from "@basango/ui/components/list-footer";
import { ToolbarIconButton } from "@basango/ui/components/page-toolbar";
import { RecordLink } from "@basango/ui/components/record-list";
import { Skeleton } from "@basango/ui/components/skeleton";
import { Link } from "@tanstack/react-router";
import { ExternalLinkIcon, SearchXIcon } from "lucide-react";

import { formatDate } from "#dashboard/app/utils/formatters";

type SearchArticle = RouterOutputs["articles"]["search"]["items"][number];

type ArticleSearchListProps = {
  articles: SearchArticle[];
  error?: { message?: string } | null;
  isError: boolean;
  isFetching: boolean;
  isPending: boolean;
  onPageChange: (page: number) => void;
  pageSize: number;
  pagination?: {
    current: number;
    pages: number;
    total: number;
  };
};

export function ArticleSearchList({
  articles,
  error,
  isError,
  isFetching,
  isPending,
  onPageChange,
  pageSize,
  pagination,
}: ArticleSearchListProps) {
  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Unable to search articles</AlertTitle>
        <AlertDescription>
          {error?.message ?? "An unexpected error occurred while searching articles."}
        </AlertDescription>
      </Alert>
    );
  }

  if (isPending) {
    return <ArticleSearchListSkeleton />;
  }

  if (articles.length === 0) {
    return (
      <EmptyState
        description="Try a broader query or remove a filter."
        icon={<SearchXIcon />}
        title="No articles match this search"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <CardList>
        {articles.map((article) => (
          <ArticleSearchResult article={article} key={article.id} />
        ))}
      </CardList>
      {pagination ? (
        <ListFooter
          isFetching={isFetching}
          onPageChange={onPageChange}
          page={pagination.current}
          pageCount={pagination.pages}
          pageSize={pageSize}
          total={pagination.total}
        />
      ) : null}
    </div>
  );
}

function ArticleSearchResult({ article }: { article: SearchArticle }) {
  return (
    <CardListRow className="items-start gap-4 py-3.5">
      <article className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="font-medium text-sm">
          <RecordLink
            className="after:rounded-none"
            render={<Link params={{ id: article.id }} to="/articles/$id" />}
          >
            <HighlightedText highlights={article.highlights.title} />
          </RecordLink>
        </h2>
        <p className="line-clamp-2 text-foreground-subtle text-sm">
          <HighlightedText highlights={article.highlights.excerpt} />
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-muted-foreground text-xs">
          <span className="text-foreground">
            {article.source.displayName ?? article.source.name}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt.toISOString()}>
            {formatDate(article.publishedAt.toISOString(), "MMM d, yyyy", false)}
          </time>
          {article.category ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{article.category.name}</span>
            </>
          ) : null}
          {article.readingTime ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime} min read</span>
            </>
          ) : null}
        </p>
      </article>
      {article.image ? (
        <img
          alt=""
          className="hidden h-16 w-24 shrink-0 rounded-lg border bg-muted object-cover @xl/main:block"
          decoding="async"
          loading="lazy"
          src={article.image}
        />
      ) : null}
      <div className="relative z-1 shrink-0">
        <ToolbarIconButton
          label="Open original"
          nativeButton={false}
          render={<a href={article.link} rel="noreferrer" target="_blank" />}
          variant="ghost"
        >
          <ExternalLinkIcon />
        </ToolbarIconButton>
      </div>
    </CardListRow>
  );
}

type HighlightedTextProps = {
  highlights: SearchArticle["highlights"]["title"];
};

function HighlightedText({ highlights }: HighlightedTextProps) {
  return highlights.map((highlight, index) =>
    highlight.highlighted ? (
      <mark
        className="rounded-sm bg-highlight px-0.5 text-highlight-foreground"
        key={`${highlight.text}:${index}`}
      >
        {cleanResultText(highlight.text)}
      </mark>
    ) : (
      <span key={`${highlight.text}:${index}`}>{cleanResultText(highlight.text)}</span>
    ),
  );
}

function ArticleSearchListSkeleton() {
  return (
    <CardList aria-busy="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <CardListRow className="flex-col items-stretch gap-2 py-3.5" key={index}>
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-48" />
        </CardListRow>
      ))}
    </CardList>
  );
}

function cleanResultText(value: string): string {
  return value.replaceAll("**", "").replaceAll("__", "");
}
