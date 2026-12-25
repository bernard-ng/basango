"use client";

import { Alert, AlertDescription, AlertTitle } from "@basango/ui/components/alert";
import { Button } from "@basango/ui/components/button";
import { DataTable } from "@basango/ui/components/data-table";
import { TableToolbar } from "@basango/ui/components/table-toolbar/table-toolbar";
import { useTableStore } from "@basango/ui/stores/table-store";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { type ManagedUser, managedUsersQueryOptions } from "../managed-users";
import type { UserRowAction } from "./user-row-actions";
import { createUsersColumns } from "./users-columns";

const initialState = {
  pagination: { pageIndex: 0, pageSize: 20 },
  sorting: [{ desc: true, id: "createdAt" }],
};

const TABLE_ID = "identity.users";

type UsersTableProps = {
  currentUserId?: string;
  onAction: (action: UserRowAction, user: ManagedUser) => void;
};

export function UsersTable({ currentUserId, onAction }: UsersTableProps) {
  const store = useTableStore(TABLE_ID, initialState);
  const sort = store.sorting[0];
  const users = useQuery({
    ...managedUsersQueryOptions({
      limit: store.pagination.pageSize,
      page: store.pagination.pageIndex + 1,
      search: store.globalFilter,
      sortBy: sort?.id,
      sortDirection: sort?.desc ? "desc" : "asc",
    }),
    enabled: typeof document !== "undefined",
    placeholderData: keepPreviousData,
  });
  const columns = useMemo(
    () => createUsersColumns({ currentUserId, onAction }),
    [currentUserId, onAction],
  );
  const pageCount = Math.max(1, Math.ceil((users.data?.total ?? 0) / store.pagination.pageSize));

  return (
    <>
      {users.isError ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to load users</AlertTitle>
          <AlertDescription className="flex items-center justify-between gap-3">
            <span>{users.error.message}</span>
            <Button onClick={() => users.refetch()} size="sm" type="button" variant="outline">
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}

      <DataTable
        columns={columns}
        data={users.data?.users ?? []}
        emptyDescription="Try another search or create a new account."
        emptyTitle="No users found"
        getRowId={(user) => user.id}
        initialState={initialState}
        loading={users.isPending}
        pageCount={pageCount}
        rowCount={users.data?.total}
        tableId={TABLE_ID}
        toolbar={(toolbar) => <TableToolbar {...toolbar} searchPlaceholder="Search by email" />}
      />
    </>
  );
}
