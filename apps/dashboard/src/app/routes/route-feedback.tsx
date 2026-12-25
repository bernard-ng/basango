import { LoadErrorState } from "@basango/ui/components/load-error-state";
import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <LoadErrorState
      error={error}
      onRetry={() => {
        reset();
        void router.invalidate();
      }}
    />
  );
}
