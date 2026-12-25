import type { ReactNode } from "react";

import { PageToolbar, PageToolbarActions } from "./page-toolbar";
import { TableBarContext } from "./page-toolbar-slots";

type ListPageProps = { children: ReactNode };

type TablePageProps = {
  children: ReactNode;
  title: string;
  /** The parts of the page, when it has several tables. */
  views?: ReactNode;
};

/** A page that introduces its lists: a `PageToolbar`, a `PageHeader`, often figures, then the lists. */
export function ListPage({ children }: ListPageProps) {
  return <main className="flex flex-col gap-4">{children}</main>;
}

/** A page that is only a table. The breadcrumb names it, and its bar takes the search and the controls of the table. */
export function TablePage({ children, title, views }: TablePageProps) {
  return (
    <TableBarContext value={true}>
      <main className="flex flex-col gap-1">
        <PageToolbar>
          {views}
          <PageToolbarActions />
        </PageToolbar>
        <h1 className="sr-only">{title}</h1>
        {children}
      </main>
    </TableBarContext>
  );
}
