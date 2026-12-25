import { Skeleton } from "../skeleton";
import { DataTableBody, DataTableCell, DataTableRow } from "./data-table-parts";

type DataTableRowsSkeletonProps = {
  columns: number;
  rows?: number;
};

export function DataTableRowsSkeleton({ columns, rows = 10 }: DataTableRowsSkeletonProps) {
  return (
    <DataTableBody>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <DataTableRow key={rowIndex}>
          {Array.from({ length: columns }).map((_, cellIndex) => (
            <DataTableCell key={cellIndex}>
              <Skeleton className="h-7 w-full" />
            </DataTableCell>
          ))}
        </DataTableRow>
      ))}
    </DataTableBody>
  );
}
