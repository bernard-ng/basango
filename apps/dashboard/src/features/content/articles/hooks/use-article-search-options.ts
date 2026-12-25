import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";

import type { ArticleSearchReferenceOption } from "../article-search-types";

const SOURCE_LIMIT = 100;

/** The categories and the sources that a search can be narrowed to. */
export function useArticleSearchOptions(): {
  categories: ArticleSearchReferenceOption[];
  sources: ArticleSearchReferenceOption[];
} {
  const trpc = useTRPC();
  const categories = useQuery(trpc.categories.list.queryOptions());
  const sources = useQuery(trpc.sources.list.queryOptions({ limit: SOURCE_LIMIT, page: 1 }));

  return {
    categories: categories.data?.map(({ id, name }) => ({ id, name })) ?? [],
    sources:
      sources.data?.items.map(({ displayName, id, name }) => ({ id, name: displayName ?? name })) ??
      [],
  };
}
