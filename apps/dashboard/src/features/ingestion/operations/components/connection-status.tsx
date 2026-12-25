import { StatusDot, type StatusTone } from "@basango/ui/components/status-dot";

type Connection = "connecting" | "disconnected" | "live";

type ConnectionStatusProps = {
  status: Connection;
};

const connections: Record<Connection, { hint: string; label: string; tone: StatusTone }> = {
  connecting: {
    hint: "Connecting to the realtime updates",
    label: "Connecting",
    tone: "neutral",
  },
  disconnected: {
    hint: "Realtime updates are unavailable: reload the page to refresh the figures",
    label: "Disconnected",
    tone: "warning",
  },
  live: { hint: "The figures update by themselves", label: "Live", tone: "success" },
};

export function ConnectionStatus({ status }: ConnectionStatusProps) {
  const { hint, label, tone } = connections[status];

  return (
    <span className="inline-flex shrink-0 px-1" role="status" title={hint}>
      <StatusDot tone={tone}>{label}</StatusDot>
    </span>
  );
}
