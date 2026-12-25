import { format } from "date-fns";

import type { PipelinePoint, ThroughputPoint } from "../operations/types";
import type { IngestionRunDetails } from "./types";

type RunDetailsModel = {
  pipelineData: PipelinePoint[];
  throughputSeries: ThroughputPoint[];
};

export function createRunDetailsModel(details: IngestionRunDetails): RunDetailsModel {
  const { run } = details;

  return {
    pipelineData: [
      { stage: "Discovered", value: run.articlesDiscovered },
      { stage: "Processed", value: run.articlesProcessed ?? 0 },
      { stage: "Persisted", value: run.articlesPersisted },
      { stage: "Skipped", value: run.articlesSkipped ?? 0 },
      { stage: "Delivered", value: run.articlesDelivered },
      { stage: "Failed", value: run.articlesFailed },
    ],
    throughputSeries: details.throughput.map((point) => ({
      delivered: point.articlesDelivered,
      discovered: point.articlesDiscovered,
      label: format(new Date(point.occurredAt), "HH:mm:ss"),
      persisted: point.articlesPersisted,
    })),
  };
}
