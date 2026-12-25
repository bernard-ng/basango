import { StatusDot } from "@basango/ui/components/status-dot";

import {
  type IngestionState,
  ingestionStateLabels,
  ingestionStateTones,
} from "../ingestion-states";

export function IngestionStateDot({ state }: { state: IngestionState }) {
  return <StatusDot tone={ingestionStateTones[state]}>{ingestionStateLabels[state]}</StatusDot>;
}
