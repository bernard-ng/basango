import { Button } from "@basango/ui/components/button";
import { EmptyState } from "@basango/ui/components/empty-state";
import { SearchIcon } from "lucide-react";

import { ARTICLE_SEARCH_EXAMPLES } from "../article-search-examples";

type ArticleSearchStartProps = { onSearch: (query: string) => void };

/** The page before the first search. */
export function ArticleSearchStart({ onSearch }: ArticleSearchStartProps) {
  return (
    <EmptyState
      description="Search headlines and full text. Use quotes for an exact phrase, or OR to compare topics."
      icon={<SearchIcon />}
      title="Explore the article archive"
    >
      <div className="flex flex-wrap justify-center gap-2">
        {ARTICLE_SEARCH_EXAMPLES.map((example) => (
          <Button
            key={example}
            onClick={() => onSearch(example)}
            size="sm"
            type="button"
            variant="outline"
          >
            {example}
          </Button>
        ))}
      </div>
    </EmptyState>
  );
}
