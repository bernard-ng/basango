"use client";

import { PillGroup } from "@basango/ui/components/pill-group";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "#dashboard/app/trpc/client";

import { useCategoryFilterParams } from "../hooks/use-category-filter-params";

const ALL_CATEGORIES = "all";

/** The categories of the feed, in the page bar. */
export function CategoryPills() {
  const trpc = useTRPC();
  const { selectedCategory, setSelectedCategory } = useCategoryFilterParams();
  const { data: categories = [] } = useQuery(trpc.categories.list.queryOptions());
  const options = [
    { label: "All", value: ALL_CATEGORIES },
    ...categories.map(({ id, name }) => ({ label: name, value: id })),
  ];

  return (
    <PillGroup
      label="Categories"
      onChange={(value) => void setSelectedCategory(value === ALL_CATEGORIES ? null : value)}
      options={options}
      value={selectedCategory ?? ALL_CATEGORIES}
    />
  );
}
