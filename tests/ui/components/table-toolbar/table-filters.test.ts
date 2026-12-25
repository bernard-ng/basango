import { describe, expect, test } from "bun:test";

import { createTable, getCoreRowModel } from "@tanstack/react-table";

import {
  availableFilters,
  selectedOption,
  viewOptions,
} from "../../../../packages/ui/src/components/table-toolbar/table-filters";

const options = [
  { label: "Running", value: "running" },
  { label: "Failed", value: "failed" },
];

describe("availableFilters", () => {
  test("keeps the filters of the table's columns, in their order", () => {
    const table = createTable<{ source: string; state: string }>({
      columns: [{ accessorKey: "state" }, { accessorKey: "source" }],
      data: [],
      getCoreRowModel: getCoreRowModel(),
      onStateChange: () => undefined,
      renderFallbackValue: null,
      state: {},
    });
    const filters = [{ columnId: "source" }, { columnId: "unknown" }, { columnId: "state" }];

    expect(availableFilters(table, filters)).toEqual([
      { columnId: "source" },
      { columnId: "state" },
    ]);
  });
});

describe("selectedOption", () => {
  test("finds the option of a single value", () => {
    expect(selectedOption(options, "failed")?.label).toBe("Failed");
  });

  test("finds the option of the first value of a list", () => {
    expect(selectedOption(options, ["running", "failed"])?.label).toBe("Running");
  });

  test.each([
    ["no value", undefined],
    ["an empty list", []],
    ["an unknown value", "lost"],
  ])("finds nothing for %s", (_, value) => {
    expect(selectedOption(options, value)).toBeUndefined();
  });

  test("tells a number from its text", () => {
    const numericOptions = [{ label: "One", value: 1 }];

    expect(selectedOption(numericOptions, 1)?.label).toBe("One");
    expect(selectedOption(numericOptions, "1")).toBeUndefined();
  });
});

describe("viewOptions", () => {
  test("keeps the order in which the views are written", () => {
    expect(
      viewOptions([
        ["running", "Running"],
        ["failed", "Failed"],
      ]),
    ).toEqual(options);
  });
});
