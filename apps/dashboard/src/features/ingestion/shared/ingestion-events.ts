import type { StatusTone } from "@basango/ui/components/status-dot";

import type { IngestionRunActivity } from "../runs/types";

type IngestionEvent = IngestionRunActivity["type"];

export const ingestionEventLabels: Record<IngestionEvent, string> = {
  "agent.heartbeat": "Heartbeat",
  "agent.reset": "Agent reset",
  "run.completed": "Completed",
  "run.failed": "Failed",
  "run.preparing": "Preparing",
  "run.progress": "Progress",
  "run.started": "Started",
};

export const ingestionEventTones: Record<IngestionEvent, StatusTone> = {
  "agent.heartbeat": "neutral",
  "agent.reset": "warning",
  "run.completed": "success",
  "run.failed": "danger",
  "run.preparing": "warning",
  "run.progress": "info",
  "run.started": "info",
};
