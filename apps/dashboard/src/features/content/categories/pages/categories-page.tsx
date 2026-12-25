"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { ListPage } from "@basango/ui/components/list-page";
import { PageHeader } from "@basango/ui/components/page-header";
import {
  PageToolbar,
  PageToolbarActions,
  ToolbarIconButton,
} from "@basango/ui/components/page-toolbar";
import { useQuery } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";

import { CategoriesTable } from "../components/categories-table";
import type { CategoryRowAction } from "../components/category-row-actions";
import { AssignmentDistributionCard, ClusteringMetrics } from "../components/clustering-stats";
import { UnmatchedSourceLabelsSheet } from "../components/unmatched-source-labels-sheet";
import { CategoryDeleteDialog } from "../dialogs/category-delete-dialog";
import { CategoryDialog } from "../dialogs/category-dialog";

type ManagedCategory = RouterOutputs["categories"]["list"][number];

export function CategoriesPage() {
  const trpc = useTRPC();
  const categories = useQuery(trpc.categories.list.queryOptions());
  const stats = useQuery(trpc.categories.stats.queryOptions());
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ManagedCategory>();
  const [deletingCategory, setDeletingCategory] = useState<ManagedCategory>();
  const error = categories.error ?? stats.error;

  function handleCategoryAction(action: CategoryRowAction, category: ManagedCategory) {
    if (action === "edit") {
      setEditingCategory(category);
      return;
    }

    setDeletingCategory(category);
  }

  return (
    <ListPage>
      <PageToolbar>
        <PageToolbarActions>
          <UnmatchedSourceLabelsSheet
            categories={categories.data ?? []}
            unmatchedLabels={stats.data?.unknownCandidates ?? []}
          />
          <ToolbarIconButton
            label="Add category"
            onClick={() => setIsCreateOpen(true)}
            type="button"
          >
            <PlusIcon />
          </ToolbarIconButton>
        </PageToolbarActions>
      </PageToolbar>
      <PageHeader
        description="How articles are sorted. When an article matches several categories, the highest weight wins."
        title="Categories"
      />

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to load category management</AlertTitle>
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      ) : null}

      {stats.isError ? null : <ClusteringMetrics stats={stats.data} />}
      <CategoriesTable
        categories={categories.data ?? []}
        isLoading={categories.isPending}
        onAction={handleCategoryAction}
      />
      {stats.isError ? null : <AssignmentDistributionCard stats={stats.data} />}

      <CategoryDialog onOpenChange={setIsCreateOpen} open={isCreateOpen} />

      {editingCategory ? (
        <CategoryDialog
          category={editingCategory}
          onOpenChange={(open) => {
            if (!open) {
              setEditingCategory(undefined);
            }
          }}
          open
        />
      ) : null}

      {deletingCategory ? (
        <CategoryDeleteDialog
          category={deletingCategory}
          onOpenChange={(open) => {
            if (!open) {
              setDeletingCategory(undefined);
            }
          }}
          open
        />
      ) : null}
    </ListPage>
  );
}
