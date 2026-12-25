"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { EmptyState } from "@basango/ui/components/empty-state";
import { ListFooter } from "@basango/ui/components/list-footer";
import { NewspaperIcon } from "lucide-react";

import { ArticleCard, ArticleCardSkeleton } from "./article-card";

type Article = RouterOutputs["articles"]["list"]["items"][number];

type ArticleGridProps = {
  articles: Article[];
  emptyMessage: string;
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

const gridClassName = "grid gap-3 @xl/main:grid-cols-2 @4xl/main:grid-cols-3 @6xl/main:grid-cols-4";

export function ArticleGrid({
  articles,
  emptyMessage,
  error,
  isError,
  isFetching,
  isPending,
  onPageChange,
  pageSize,
  pagination,
}: ArticleGridProps) {
  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Unable to load articles</AlertTitle>
        <AlertDescription>
          {error?.message ?? "An unexpected error occurred while fetching articles."}
        </AlertDescription>
      </Alert>
    );
  }

  if (isPending) {
    return (
      <div aria-busy="true" className={gridClassName}>
        {Array.from({ length: 8 }).map((_, index) => (
          <ArticleCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (articles.length === 0) {
    return <EmptyState description={emptyMessage} icon={<NewspaperIcon />} title="No articles" />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className={gridClassName}>
        {articles.map((article) => (
          <ArticleCard article={article} key={article.id} />
        ))}
      </div>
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
