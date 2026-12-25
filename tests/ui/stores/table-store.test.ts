import { describe, expect, test } from "bun:test";

import { createTableStore } from "../../../packages/ui/src/stores/table-store";

const thirdPage = { pageIndex: 2, pageSize: 25 };

describe("table store", () => {
  test("returns to the first page when a filter changes", () => {
    const store = createTableStore("test-column-filters", { pagination: thirdPage });

    store.getState().setColumnFilters([{ id: "state", value: "failed" }]);

    expect(store.getState().columnFilters).toEqual([{ id: "state", value: "failed" }]);
    expect(store.getState().pagination).toEqual({ pageIndex: 0, pageSize: 25 });
  });

  test("returns to the first page when the order changes", () => {
    const store = createTableStore("test-sorting", { pagination: thirdPage });

    store.getState().setSorting([{ desc: true, id: "createdAt" }]);

    expect(store.getState().sorting).toEqual([{ desc: true, id: "createdAt" }]);
    expect(store.getState().pagination).toEqual({ pageIndex: 0, pageSize: 25 });
  });

  test("searches only when the query changes, not at each key", () => {
    const store = createTableStore("test-search", { pagination: thirdPage });

    store.getState().setGlobalFilterInput("okapi");

    expect(store.getState().globalFilter).toBe("");
    expect(store.getState().pagination).toEqual(thirdPage);

    store.getState().setGlobalFilter("okapi");

    expect(store.getState().globalFilter).toBe("okapi");
    expect(store.getState().pagination.pageIndex).toBe(0);
  });

  test("keeps the page when rows are selected or columns are hidden", () => {
    const store = createTableStore("test-selection", { pagination: thirdPage });

    store.getState().setRowSelection({ first: true });
    store.getState().setColumnVisibility({ state: false });

    expect(store.getState().pagination).toEqual(thirdPage);
  });

  test("applies an updater to the previous filters", () => {
    const store = createTableStore("test-updater", {
      columnFilters: [{ id: "state", value: "failed" }],
    });

    store
      .getState()
      .setColumnFilters((previous) => [...previous, { id: "sourceId", value: "radiookapi.net" }]);

    expect(store.getState().columnFilters.map((filter) => filter.id)).toEqual([
      "state",
      "sourceId",
    ]);
  });
});
