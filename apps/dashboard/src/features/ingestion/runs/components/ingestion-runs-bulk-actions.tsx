"use client";

import type { DataTableInstance } from "@basango/ui/components/data-table";
import { BulkActionButton } from "@basango/ui/components/table-toolbar/bulk-action-button";
import { CircleCheckIcon, CircleXIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { useIngestionRunActions } from "../hooks/use-ingestion-run-actions";
import type { IngestionRun, IngestionRunAction } from "../types";
import { IngestionRunActionDialog } from "./ingestion-run-action-dialog";

type IngestionRunsBulkActionsProps = {
  table: DataTableInstance<IngestionRun>;
};

export function IngestionRunsBulkActions({ table }: IngestionRunsBulkActionsProps) {
  const [action, setAction] = useState<IngestionRunAction | undefined>(undefined);
  const { closeRuns, deleteRuns } = useIngestionRunActions();
  const runIds = table.getSelectedRowModel().rows.map((row) => row.id);
  const isPending = closeRuns.isPending || deleteRuns.isPending;

  function finishAction() {
    table.resetRowSelection();
    setAction(undefined);
  }

  function confirmAction() {
    if (!action) {
      return;
    }

    const options = { onSuccess: finishAction };

    if (action === "delete") {
      deleteRuns.mutate({ runIds }, options);
      return;
    }

    closeRuns.mutate({ runIds, state: action }, options);
  }

  return (
    <>
      <BulkActionButton disabled={isPending} onClick={() => setAction("completed")}>
        <CircleCheckIcon />
        Mark completed
      </BulkActionButton>
      <BulkActionButton disabled={isPending} onClick={() => setAction("failed")}>
        <CircleXIcon />
        Mark failed
      </BulkActionButton>
      <BulkActionButton disabled={isPending} isDestructive onClick={() => setAction("delete")}>
        <Trash2Icon />
        Delete history
      </BulkActionButton>
      <IngestionRunActionDialog
        action={action}
        count={runIds.length}
        isPending={isPending}
        onConfirm={confirmAction}
        onOpenChange={(open) => {
          if (!open && !isPending) {
            setAction(undefined);
          }
        }}
      />
    </>
  );
}
