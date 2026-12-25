"use client";

import { ToolbarButtonDot, ToolbarIconButton } from "@basango/ui/components/page-toolbar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@basango/ui/components/sheet";
import { TagsIcon } from "lucide-react";

import { formatNumber } from "#dashboard/app/utils/formatters";

import type {
  CategoryTaggingPromptCategory,
  UnmatchedSourceLabel,
} from "../category-tagging-prompt";
import { CategoryTaggingPromptDialog } from "../dialogs/category-tagging-prompt-dialog";

type UnmatchedSourceLabelsSheetProps = {
  categories: readonly CategoryTaggingPromptCategory[];
  unmatchedLabels: readonly UnmatchedSourceLabel[];
};

/** The labels of the sources that no category claims. Its button carries a dot when there is one. */
export function UnmatchedSourceLabelsSheet({
  categories,
  unmatchedLabels,
}: UnmatchedSourceLabelsSheetProps) {
  const count = unmatchedLabels.length;

  return (
    <Sheet>
      <SheetTrigger
        disabled={count === 0}
        render={
          <ToolbarIconButton
            className="relative"
            label={`Unmatched source labels (${formatNumber(count)})`}
            type="button"
          />
        }
      >
        <TagsIcon />
        {count > 0 ? <ToolbarButtonDot /> : null}
      </SheetTrigger>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="border-b pr-12">
          <SheetTitle>Unmatched source labels</SheetTitle>
          <SheetDescription>
            {formatNumber(count)} {count === 1 ? "label is" : "labels are"} not covered by any
            category candidate.
          </SheetDescription>
        </SheetHeader>
        <ul className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-2 text-sm">
          {unmatchedLabels.map((label) => (
            <li className="flex min-h-8 items-center justify-between gap-4" key={label.candidate}>
              <span className="min-w-0 break-words">{label.candidate}</span>
              <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                {formatNumber(label.count)}
              </span>
            </li>
          ))}
        </ul>
        <SheetFooter className="flex-row justify-end border-t">
          <CategoryTaggingPromptDialog categories={categories} unmatchedLabels={unmatchedLabels} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
