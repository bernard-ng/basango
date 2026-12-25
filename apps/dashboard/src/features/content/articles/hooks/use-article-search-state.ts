import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import type {
  ArticleSearchFilterState,
  ArticleSearchScope,
  ArticleSearchSort,
} from "../article-search-types";

const SENTIMENTS = ["negative", "neutral", "positive"] as const;
const SEARCH_SCOPES = ["all", "title"] as const;
const SEARCH_SORTS = ["relevance", "newest"] as const;

/** The search on screen. The address holds all of it, so that a search can be shared. */
export function useArticleSearchState() {
  const [search, setSearch] = useQueryStates({
    after: parseAsString,
    before: parseAsString,
    category: parseAsString,
    q: parseAsString,
    scope: parseAsStringLiteral(SEARCH_SCOPES),
    sentiment: parseAsStringLiteral(SENTIMENTS),
    sort: parseAsStringLiteral(SEARCH_SORTS),
    source: parseAsString,
  });
  const filters: ArticleSearchFilterState = {
    categoryId: search.category ?? undefined,
    publishedAfter: search.after ?? undefined,
    publishedBefore: search.before ?? undefined,
    sentiment: search.sentiment ?? undefined,
    sourceId: search.source ?? undefined,
  };

  return {
    clearFilters() {
      void setSearch({ after: null, before: null, category: null, sentiment: null, source: null });
    },
    filters,
    query: search.q?.trim() ?? "",
    scope: search.scope ?? "all",
    setFilters(nextFilters: ArticleSearchFilterState) {
      void setSearch({
        after: nextFilters.publishedAfter ?? null,
        before: nextFilters.publishedBefore ?? null,
        category: nextFilters.categoryId ?? null,
        sentiment: nextFilters.sentiment ?? null,
        source: nextFilters.sourceId ?? null,
      });
    },
    setQuery(query: string) {
      void setSearch({ q: query || null });
    },
    setScope(scope: ArticleSearchScope) {
      void setSearch({ scope: scope === "all" ? null : scope });
    },
    setSort(sort: ArticleSearchSort) {
      void setSearch({ sort: sort === "relevance" ? null : sort });
    },
    sort: search.sort ?? "relevance",
  };
}

export type ArticleSearchState = ReturnType<typeof useArticleSearchState>;
