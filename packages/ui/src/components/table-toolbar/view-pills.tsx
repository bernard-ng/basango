import type { DataTableInstance } from "../data-table";
import { PageViews } from "../page-toolbar-slots";
import { PillGroup } from "../pill-group";
import { type TableViews, selectedOption } from "./table-filters";

type ViewPillsProps<TData> = {
  rowCount?: number;
  table: DataTableInstance<TData>;
  views: TableViews;
};

const allValue = "all";

/** The views of a list, in the page bar. The current one shows how many rows it holds. */
export function ViewPills<TData>({ rowCount, table, views }: ViewPillsProps<TData>) {
  const column = table.getColumn(views.columnId);
  const selected = selectedOption(views.options, column?.getFilterValue());
  const selectedValue = selected ? String(selected.value) : allValue;
  const options = [{ label: views.allLabel, value: allValue }, ...views.options].map((option) => {
    const value = String(option.value);

    return { count: value === selectedValue ? rowCount : undefined, label: option.label, value };
  });

  return (
    <PageViews>
      <PillGroup
        label="Views"
        onChange={(value) =>
          column?.setFilterValue(
            views.options.find((option) => String(option.value) === value)?.value,
          )
        }
        options={options}
        value={selectedValue}
      />
    </PageViews>
  );
}
