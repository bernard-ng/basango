"use client";

import { FilterChip, FilterChipBar } from "@basango/ui/components/filter-chip";
import { Spinner } from "@basango/ui/components/spinner";

import { formatNumber } from "#dashboard/app/utils/formatters";

import type { ArticleSearchReferenceOption } from "../article-search-types";
import { sentimentLabels } from "../article-sentiment";
import {
  SEARCH_PAGE_SIZE,
  type useArticleSearchResults,
} from "../hooks/use-article-search-results";
import type { ArticleSearchState } from "../hooks/use-article-search-state";
import { ArticleSearchList } from "./article-search-list";

type ArticleSearchResultsProps = {
  categories: ArticleSearchReferenceOption[];
  results: ReturnType<typeof useArticleSearchResults>;
  search: ArticleSearchState;
  sources: ArticleSearchReferenceOption[];
};

export function ArticleSearchResults({
  categories,
  results,
  search,
  sources,
}: ArticleSearchResultsProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <p className="flex h-5 items-center gap-2 text-muted-foreground text-xs" role="status">
        {results.data ? (
          <span>
            <span className="font-medium text-foreground tabular-nums">
              {formatResultCount(results.data.meta.total)}
            </span>{" "}
            for “{search.query}”
          </span>
        ) : results.isError ? null : (
          "Searching the article archive…"
        )}
        {results.isFetching && !results.isPending ? (
          <Spinner aria-label="Updating results" className="size-3.5" />
        ) : null}
      </p>
      <ActiveFilters categories={categories} search={search} sources={sources} />
      <ArticleSearchList
        articles={results.data?.items ?? []}
        error={results.error}
        isError={results.isError}
        isFetching={results.isFetching}
        isPending={results.isPending}
        onPageChange={results.setPage}
        pageSize={SEARCH_PAGE_SIZE}
        pagination={results.data?.meta}
      />
    </section>
  );
}

type ActiveFiltersProps = Pick<ArticleSearchResultsProps, "categories" | "search" | "sources">;

function ActiveFilters({ categories, search, sources }: ActiveFiltersProps) {
  const { clearFilters, filters, setFilters } = search;
  const { categoryId, publishedAfter, publishedBefore, sentiment, sourceId } = filters;

  if (!Object.values(filters).some(Boolean)) {
    return null;
  }

  return (
    <FilterChipBar onClear={clearFilters}>
      {categoryId ? (
        <FilterChip
          onRemove={() => setFilters({ ...filters, categoryId: undefined })}
          relation="is"
          title="Category"
          value={optionName(categories, categoryId)}
        />
      ) : null}
      {sourceId ? (
        <FilterChip
          onRemove={() => setFilters({ ...filters, sourceId: undefined })}
          relation="is"
          title="Source"
          value={optionName(sources, sourceId)}
        />
      ) : null}
      {sentiment ? (
        <FilterChip
          onRemove={() => setFilters({ ...filters, sentiment: undefined })}
          relation="is"
          title="Sentiment"
          value={sentimentLabels[sentiment]}
        />
      ) : null}
      {publishedAfter ? (
        <FilterChip
          onRemove={() => setFilters({ ...filters, publishedAfter: undefined })}
          relation="from"
          title="Published"
          value={formatDateFilter(publishedAfter)}
        />
      ) : null}
      {publishedBefore ? (
        <FilterChip
          onRemove={() => setFilters({ ...filters, publishedBefore: undefined })}
          relation="until"
          title="Published"
          value={formatDateFilter(publishedBefore)}
        />
      ) : null}
    </FilterChipBar>
  );
}

function optionName(options: ArticleSearchReferenceOption[], id: string): string {
  return options.find((option) => option.id === id)?.name ?? "Unknown";
}

function formatDateFilter(value: string): string {
  const date = new Date(`${value}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(date);
}

function formatResultCount(total: number): string {
  return `${formatNumber(total)} ${total === 1 ? "article" : "articles"}`;
}
