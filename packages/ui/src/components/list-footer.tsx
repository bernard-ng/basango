import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { formatNumber } from "../lib/format";
import { Button } from "./button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

type ListFooterProps = {
  isFetching?: boolean;
  onPageChange: (page: number) => void;
  /** Leave it out for a list whose page size does not change. */
  onPageSizeChange?: (pageSize: number) => void;
  /** The page on screen, from 1. */
  page: number;
  pageCount: number;
  pageSize: number;
  pageSizes?: readonly number[];
  total: number;
};

const defaultPageSizes = [10, 20, 30, 40, 50];

/** The compact footer of a list: the range on screen, the page size and the page. */
export function ListFooter({
  isFetching = false,
  onPageChange,
  onPageSizeChange,
  page,
  pageCount,
  pageSize,
  pageSizes = defaultPageSizes,
  total,
}: ListFooterProps) {
  const lastPage = Math.max(pageCount, 1);
  const firstRow = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastRow = Math.min(page * pageSize, total);

  return (
    <div
      className="flex flex-wrap items-center gap-3 text-muted-foreground text-xs"
      data-slot="list-footer"
    >
      <span className="flex-1 whitespace-nowrap tabular-nums">
        {formatNumber(firstRow)}–{formatNumber(lastRow)} of {formatNumber(total)}
      </span>
      {onPageSizeChange ? (
        <div className="flex items-center gap-1">
          <span>Rows per page</span>
          <Select
            onValueChange={(value) => onPageSizeChange(Number(value))}
            value={String(pageSize)}
          >
            <SelectTrigger
              aria-label="Rows per page"
              className="border-transparent bg-transparent shadow-none"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent data-size="sm" side="top">
              {pageSizes.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}
      <div className="flex items-center gap-1">
        <Button
          aria-label="Previous page"
          disabled={isFetching || page <= 1}
          onClick={() => onPageChange(page - 1)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <ChevronLeftIcon />
        </Button>
        <span className="min-w-14 text-center tabular-nums">
          {formatNumber(page)} / {formatNumber(lastPage)}
        </span>
        <Button
          aria-label="Next page"
          disabled={isFetching || page >= lastPage}
          onClick={() => onPageChange(page + 1)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
}
