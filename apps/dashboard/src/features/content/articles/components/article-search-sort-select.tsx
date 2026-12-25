import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@basango/ui/components/select";

import type { ArticleSearchSort } from "../article-search-types";

type ArticleSearchSortSelectProps = {
  onChange: (sort: ArticleSearchSort) => void;
  value: ArticleSearchSort;
};

const sortLabels: Record<ArticleSearchSort, string> = {
  newest: "Newest first",
  relevance: "Most relevant",
};

export function ArticleSearchSortSelect({ onChange, value }: ArticleSearchSortSelectProps) {
  return (
    <Select
      items={sortLabels}
      onValueChange={(sort) => {
        if (sort) {
          onChange(sort);
        }
      }}
      value={value}
    >
      <SelectTrigger
        aria-label="Sort search results"
        className="rounded-full text-sm data-[size=default]:h-7"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectItem value="relevance">{sortLabels.relevance}</SelectItem>
        <SelectItem value="newest">{sortLabels.newest}</SelectItem>
      </SelectContent>
    </Select>
  );
}
