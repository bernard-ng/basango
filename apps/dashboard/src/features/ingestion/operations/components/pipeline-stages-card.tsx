import { BreakdownList } from "@basango/ui/components/charts/breakdown-list";
import { ChartCard } from "@basango/ui/components/charts/chart-card";
import { EmptyNote } from "@basango/ui/components/empty-note";

import type { PipelinePoint } from "../types";

type PipelineStagesCardProps = {
  data: PipelinePoint[];
  description?: string;
};

/** How many of the articles that were found went through each stage. */
export function PipelineStagesCard({
  data,
  description = "Totals across the latest runs, as a share of what was discovered.",
}: PipelineStagesCardProps) {
  const highest = Math.max(0, ...data.map(({ value }) => value));
  const buckets = data.map(({ stage, value }) => ({
    count: value,
    key: stage,
    label: stage,
    share: highest > 0 ? (value / highest) * 100 : 0,
  }));

  return (
    <ChartCard description={description} title="Pipeline stages">
      {highest > 0 ? (
        <BreakdownList buckets={buckets} />
      ) : (
        <EmptyNote>No article has gone through the pipeline yet.</EmptyNote>
      )}
    </ChartCard>
  );
}
