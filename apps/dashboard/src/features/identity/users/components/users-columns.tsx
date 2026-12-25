import type { DataTableColumnDef } from "@basango/ui/components/data-table";
import { StackedCell } from "@basango/ui/components/stacked-cell";
import { StatusDot } from "@basango/ui/components/status-dot";
import { fillColumn } from "@basango/ui/lib/column-meta";

import type { ManagedUser } from "../managed-users";
import { userRole, userRoleLabels } from "../user-role";
import { type UserRowAction, UserRowActions } from "./user-row-actions";

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
});

type CreateUsersColumnsOptions = {
  currentUserId?: string;
  onAction: (action: UserRowAction, user: ManagedUser) => void;
};

export function createUsersColumns({
  currentUserId,
  onAction,
}: CreateUsersColumnsOptions): DataTableColumnDef<ManagedUser>[] {
  return [
    {
      accessorKey: "name",
      cell: ({ row }) => (
        <StackedCell caption={row.original.email}>
          <span className="font-medium">
            {row.original.name}
            {row.original.id === currentUserId ? (
              <span className="font-normal text-muted-foreground"> (you)</span>
            ) : null}
          </span>
        </StackedCell>
      ),
      enableHiding: false,
      header: "User",
      meta: fillColumn,
    },
    {
      accessorKey: "role",
      cell: ({ row }) => userRoleLabels[userRole(row.original)],
      enableSorting: false,
      header: "Role",
    },
    {
      accessorKey: "banned",
      cell: ({ row }) => <AccountStatus user={row.original} />,
      enableSorting: false,
      header: "Status",
    },
    {
      accessorKey: "createdAt",
      cell: ({ row }) => (
        <time
          className="text-muted-foreground text-xs"
          dateTime={new Date(row.original.createdAt).toISOString()}
        >
          {dateFormatter.format(new Date(row.original.createdAt))}
        </time>
      ),
      header: "Created",
    },
    {
      cell: ({ row }) => (
        <UserRowActions
          isCurrentUser={row.original.id === currentUserId}
          onAction={onAction}
          user={row.original}
        />
      ),
      enableHiding: false,
      enableSorting: false,
      header: "",
      id: "actions",
    },
  ];
}

function AccountStatus({ user }: { user: ManagedUser }) {
  if (!user.banned) {
    return <StatusDot tone="success">Active</StatusDot>;
  }

  const expiresAt = user.banExpires ? new Date(user.banExpires) : undefined;
  const isExpired = expiresAt ? expiresAt.getTime() <= Date.now() : false;

  return (
    <span className="flex max-w-56 items-center gap-2" title={user.banReason ?? undefined}>
      <StatusDot tone={isExpired ? "neutral" : "danger"}>
        {isExpired ? "Ban expired" : "Banned"}
      </StatusDot>
      {user.banReason ? (
        <span className="truncate text-muted-foreground text-xs">{user.banReason}</span>
      ) : null}
    </span>
  );
}
