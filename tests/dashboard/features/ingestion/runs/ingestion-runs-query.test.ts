import { describe, expect, test } from "bun:test";

import { resolveIngestionRunStates } from "../../../../../apps/dashboard/src/features/ingestion/runs/ingestion-runs-query";

describe("resolveIngestionRunStates", () => {
  test("reads the single state of a view", () => {
    expect(resolveIngestionRunStates("failed")).toEqual(["failed"]);
  });

  test("reads the states of a filter and drops the unknown ones", () => {
    expect(resolveIngestionRunStates(["running", "lost", "completed"])).toEqual([
      "running",
      "completed",
    ]);
  });

  test("keeps every run when nothing is selected", () => {
    expect(resolveIngestionRunStates(undefined)).toEqual([]);
  });
});
