import { AlertTriangleIcon } from "lucide-react";

import { Button } from "./button";
import { PageState } from "./page-state";

type LoadErrorStateProps = {
  error: unknown;
  onRetry: () => void;
};

/** A page that could not load: why, and another try. */
export function LoadErrorState({ error, onRetry }: LoadErrorStateProps) {
  return (
    <PageState
      description={
        (error instanceof Error && error.message) || "The page cannot be loaded right now."
      }
      icon={<AlertTriangleIcon />}
      title="Unable to load"
      tone="danger"
    >
      <Button onClick={onRetry} type="button" variant="outline">
        Try again
      </Button>
    </PageState>
  );
}
