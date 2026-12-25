import { ListFooter } from "../list-footer";
import type { DataTableInstance } from "./data-table-contracts";

type DataTablePaginationProps<TData> = {
  pageSizes?: readonly number[];
  rowCount?: number;
  table: DataTableInstance<TData>;
};

export function DataTablePagination<TData>({
  pageSizes,
  rowCount = 0,
  table,
}: DataTablePaginationProps<TData>) {
  const { pageIndex, pageSize } = table.getState().pagination;

  return (
    <ListFooter
      onPageChange={(page) => table.setPageIndex(page - 1)}
      onPageSizeChange={(size) => table.setPageSize(size)}
      page={pageIndex + 1}
      pageCount={table.getPageCount()}
      pageSize={pageSize}
      pageSizes={pageSizes}
      total={rowCount}
    />
  );
}
