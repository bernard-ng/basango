"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Input } from "@basango/ui/components/input";
import { PropertyPanel, PropertyPanelCard } from "@basango/ui/components/property-panel";
import { cn } from "@basango/ui/lib/utils";
import { CheckIcon } from "lucide-react";
import { useId } from "react";

import { formatNumber } from "#dashboard/app/utils/formatters";

import type {
  ArticleSearchFilterState,
  ArticleSearchReferenceOption,
} from "../article-search-types";

type ArticleSearchFacets = RouterOutputs["articles"]["search"]["facets"];

type ArticleSearchFiltersProps = {
  categories: ArticleSearchReferenceOption[];
  facets?: ArticleSearchFacets;
  filters: ArticleSearchFilterState;
  onChange: (filters: ArticleSearchFilterState) => void;
  sources: ArticleSearchReferenceOption[];
};

const sentimentOptions = [
  { id: "positive", name: "Positive" },
  { id: "neutral", name: "Neutral" },
  { id: "negative", name: "Negative" },
] as const;

export function ArticleSearchFilters({
  categories,
  facets,
  filters,
  onChange,
  sources,
}: ArticleSearchFiltersProps) {
  return (
    <PropertyPanel isSticky label="Refine search results">
      <PropertyPanelCard title="Publication date">
        <div className="grid grid-cols-2 gap-2 px-3 pb-1">
          <DateFilter
            label="From"
            max={filters.publishedBefore}
            onChange={(publishedAfter) => onChange({ ...filters, publishedAfter })}
            value={filters.publishedAfter}
          />
          <DateFilter
            label="To"
            min={filters.publishedAfter}
            onChange={(publishedBefore) => onChange({ ...filters, publishedBefore })}
            value={filters.publishedBefore}
          />
        </div>
      </PropertyPanelCard>

      <PropertyPanelCard title="Sentiment">
        <div className="flex flex-col px-1.5">
          {sentimentOptions.map(({ id, name }) => (
            <FilterOption
              count={facets?.sentiment?.[id]}
              isActive={filters.sentiment === id}
              key={id}
              label={name}
              onClick={() =>
                onChange({ ...filters, sentiment: filters.sentiment === id ? undefined : id })
              }
            />
          ))}
        </div>
      </PropertyPanelCard>

      <PropertyPanelCard title="Category">
        <FilterOptionList
          activeId={filters.categoryId}
          counts={facets?.categoryId}
          onChange={(categoryId) => onChange({ ...filters, categoryId })}
          options={categories}
        />
      </PropertyPanelCard>

      <PropertyPanelCard title="Source">
        <FilterOptionList
          activeId={filters.sourceId}
          counts={facets?.sourceId}
          onChange={(sourceId) => onChange({ ...filters, sourceId })}
          options={sources}
        />
      </PropertyPanelCard>
    </PropertyPanel>
  );
}

type DateFilterProps = {
  label: string;
  max?: string;
  min?: string;
  onChange: (value?: string) => void;
  value?: string;
};

function DateFilter({ label, max, min, onChange, value }: DateFilterProps) {
  const id = useId();

  return (
    <div className="grid min-w-0 gap-1">
      <label className="text-muted-foreground text-xs" htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        max={max}
        min={min}
        onChange={(event) => onChange(event.target.value || undefined)}
        type="date"
        value={value ?? ""}
      />
    </div>
  );
}

type FilterOptionListProps = {
  activeId?: string;
  counts?: Record<string, number>;
  onChange: (id?: string) => void;
  options: ArticleSearchReferenceOption[];
};

/** The current choice first, then the options with the most results. */
function FilterOptionList({ activeId, counts, onChange, options }: FilterOptionListProps) {
  const orderedOptions = [...options].sort((left, right) => {
    if (left.id === activeId) {
      return -1;
    }

    if (right.id === activeId) {
      return 1;
    }

    return (
      (counts?.[right.id] ?? 0) - (counts?.[left.id] ?? 0) || left.name.localeCompare(right.name)
    );
  });

  if (orderedOptions.length === 0) {
    return <p className="px-3 pb-1 text-muted-foreground text-xs">No options available.</p>;
  }

  return (
    <div className="flex max-h-56 flex-col overflow-y-auto px-1.5 [scrollbar-width:thin]">
      {orderedOptions.map(({ id, name }) => (
        <FilterOption
          count={counts?.[id]}
          isActive={activeId === id}
          key={id}
          label={name}
          onClick={() => onChange(activeId === id ? undefined : id)}
        />
      ))}
    </div>
  );
}

type FilterOptionProps = {
  count?: number;
  isActive: boolean;
  label: string;
  onClick: () => void;
};

function FilterOption({ count, isActive, label, onClick }: FilterOptionProps) {
  return (
    <button
      aria-pressed={isActive}
      className="flex min-h-8 w-full shrink-0 items-center gap-2 rounded-lg px-1.5 text-left text-sm outline-none transition-colors duration-100 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"
      onClick={onClick}
      type="button"
    >
      <span
        className={cn(
          "flex size-3.5 shrink-0 items-center justify-center rounded-sm border border-field-border bg-field",
          isActive && "border-primary bg-primary text-primary-foreground",
        )}
      >
        {isActive ? <CheckIcon aria-hidden="true" className="size-3" /> : null}
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count === undefined ? null : (
        <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
          {formatNumber(count)}
        </span>
      )}
    </button>
  );
}
