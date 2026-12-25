import type { IngestionRunState } from "@basango/domain/models";
import type { StatusTone } from "@basango/ui/components/status-dot";
import type { TableFacetOption } from "@basango/ui/components/table-toolbar/table-filters";

/** The states of a run and those of an agent. */
export type IngestionState = IngestionRunState | "busy" | "idle" | "offline";

export const ingestionStateLabels: Record<IngestionState, string> = {
  busy: "Busy",
  completed: "Completed",
  failed: "Failed",
  idle: "Idle",
  offline: "Offline",
  preparing: "Preparing",
  running: "Running",
};

export const ingestionStateTones: Record<IngestionState, StatusTone> = {
  busy: "info",
  completed: "success",
  failed: "danger",
  idle: "neutral",
  offline: "danger",
  preparing: "warning",
  running: "info",
};

const runStates = ["running", "completed", "failed", "preparing"] as const;

/** The states of a run as filters, the ones an operator opens most first. */
export const runStateOptions = runStates.map((state) => ({
  label: ingestionStateLabels[state],
  tone: ingestionStateTones[state],
  value: state,
})) satisfies TableFacetOption[];
