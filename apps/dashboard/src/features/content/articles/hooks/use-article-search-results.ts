import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";

import { resolveArticleSearchDates } from "../article-search-params";
import type { ArticleSearchState } from "./use-article-search-state";

export const SEARCH_PAGE_SIZE = 12;

export function useArticleSearchResults({ filters, query, scope, sort }: ArticleSearchState) {
  const trpc = useTRPC();
  const searchKey = JSON.stringify([query, scope, sort, filters]);
  const [position, setPosition] = useState({ page: 1, searchKey });
  // Another search starts again from its first page.
  const page = position.searchKey === searchKey ? position.page : 1;
  const { publishedAfter, publishedBefore } = resolveArticleSearchDates({
    after: filters.publishedAfter,
    before: filters.publishedBefore,
  });
  const results = useQuery({
    ...trpc.articles.search.queryOptions({
      categoryId: filters.categoryId,
      facets: ["sourceId", "categoryId", "sentiment"],
      limit: SEARCH_PAGE_SIZE,
      page,
      publishedAfter,
      publishedBefore,
      query: query || "_",
      scope,
      sentiment: filters.sentiment,
      sort,
      sourceId: filters.sourceId,
    }),
    enabled: query.length > 0,
    placeholderData: keepPreviousData,
  });

  return {
    ...results,
    setPage: (nextPage: number) => setPosition({ page: nextPage, searchKey }),
  };
}
