import { describe, expect, test } from "bun:test";

import { createTable, getCoreRowModel } from "@tanstack/react-table";

import {
  describeSortOrder,
  usualSortDirection,
} from "../../../../packages/ui/src/components/data-table/data-table-sort";

describe("table sort order", () => {
  test("sorts names from A to Z first", () => {
    const table = createValueTable(["Radio Okapi", "Actualite"]);

    expect(usualSortDirection(table, "value")).toBe("asc");
    expect(describeSortOrder(table, "value", "asc")).toEqual({ isUsual: true, label: "A–Z" });
    expect(describeSortOrder(table, "value", "desc")).toEqual({ isUsual: false, label: "Z–A" });
  });

  test("sorts numbers from the highest first, zero included", () => {
    const table = createValueTable([0, 12]);

    expect(usualSortDirection(table, "value")).toBe("desc");
    expect(describeSortOrder(table, "value", "desc")).toEqual({
      isUsual: true,
      label: "Highest first",
    });
    expect(describeSortOrder(table, "value", "asc")).toEqual({
      isUsual: false,
      label: "Lowest first",
    });
  });

  test.each([
    ["Date objects", new Date("2026-08-26T12:00:00.000Z")],
    ["ISO strings", "2026-08-26T12:00:00.000Z"],
  ])("sorts %s from the newest first", (_, value) => {
    const table = createValueTable([value]);

    expect(usualSortDirection(table, "value")).toBe("desc");
    expect(describeSortOrder(table, "value", "desc").label).toBe("Newest first");
    expect(describeSortOrder(table, "value", "asc").label).toBe("Oldest first");
  });

  test("reads the first row that has a value", () => {
    const table = createValueTable([null, undefined, "Radio Okapi"]);

    expect(usualSortDirection(table, "value")).toBe("asc");
  });

  test.each([
    ["no rows", []],
    ["only empty values", [null, undefined]],
  ])("counts a column with %s as dates", (_, values) => {
    const table = createValueTable(values);

    expect(describeSortOrder(table, "value", "desc")).toEqual({
      isUsual: true,
      label: "Newest first",
    });
  });
});

function createValueTable(values: readonly unknown[]) {
  return createTable<{ value: unknown }>({
    columns: [{ accessorKey: "value" }],
    data: values.map((value) => ({ value })),
    getCoreRowModel: getCoreRowModel(),
    onStateChange: () => undefined,
    renderFallbackValue: null,
    state: {},
  });
}
