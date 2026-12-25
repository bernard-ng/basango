"use client";

import { PageColumn } from "@basango/ui/components/page-column";
import { PageHeader } from "@basango/ui/components/page-header";
import { PageToolbar, PageToolbarActions } from "@basango/ui/components/page-toolbar";
import {
  PanelPage,
  PanelPageAside,
  PanelPageBody,
  PanelPageContent,
  PanelPageTrigger,
} from "@basango/ui/components/panel-page";
import { PillGroup, type PillOption } from "@basango/ui/components/pill-group";

import type { ArticleSearchScope } from "../article-search-types";
import { ArticleSearchBox } from "../components/article-search-box";
import { ArticleSearchFilters } from "../components/article-search-filters";
import { ArticleSearchResults } from "../components/article-search-results";
import { ArticleSearchSortSelect } from "../components/article-search-sort-select";
import { ArticleSearchStart } from "../components/article-search-start";
import { useArticleSearchOptions } from "../hooks/use-article-search-options";
import { useArticleSearchResults } from "../hooks/use-article-search-results";
import { useArticleSearchState } from "../hooks/use-article-search-state";

const scopeOptions: readonly PillOption<ArticleSearchScope>[] = [
  { label: "All content", value: "all" },
  { label: "Titles only", value: "title" },
];

export function ArticleSearchPage() {
  const search = useArticleSearchState();
  const options = useArticleSearchOptions();
  const results = useArticleSearchResults(search);
  const hasQuery = search.query.length > 0;
  const activeFilterCount = Object.values(search.filters).filter(Boolean).length;

  return (
    <PanelPage isPanelFirst>
      <PageToolbar>
        <PillGroup
          label="Search in"
          onChange={search.setScope}
          options={scopeOptions}
          value={search.scope}
        />
        <PageToolbarActions
          panel={
            hasQuery ? (
              <PanelPageTrigger activeCount={activeFilterCount} name="the filters" />
            ) : null
          }
        >
          {hasQuery ? (
            <ArticleSearchSortSelect onChange={search.setSort} value={search.sort} />
          ) : null}
        </PageToolbarActions>
      </PageToolbar>
      <PanelPageBody>
        <PanelPageContent>
          <PageColumn>
            {hasQuery ? (
              <h1 className="sr-only">Search articles</h1>
            ) : (
              <PageHeader
                description="Find reporting across the archive, then narrow it by source, category, sentiment or date."
                title="Search articles"
              />
            )}
            <ArticleSearchBox
              initialQuery={search.query}
              key={search.query}
              onSearch={search.setQuery}
            />
            {hasQuery ? (
              <ArticleSearchResults {...options} results={results} search={search} />
            ) : (
              <ArticleSearchStart onSearch={search.setQuery} />
            )}
          </PageColumn>
        </PanelPageContent>
        {hasQuery ? (
          <PanelPageAside>
            <ArticleSearchFilters
              {...options}
              facets={results.data?.facets}
              filters={search.filters}
              onChange={search.setFilters}
            />
          </PanelPageAside>
        ) : null}
      </PanelPageBody>
    </PanelPage>
  );
}
