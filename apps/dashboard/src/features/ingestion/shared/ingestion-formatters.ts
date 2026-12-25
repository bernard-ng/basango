import { format, formatDistanceToNowStrict } from "date-fns";

export function relativeTime(date: Date) {
  return formatDistanceToNowStrict(new Date(date), { addSuffix: true });
}

export function formatDateTime(date: Date) {
  return format(new Date(date), "MMM d, yyyy HH:mm:ss");
}

export function formatDuration(durationMs: number | null) {
  if (durationMs === null) {
    return "—";
  }

  if (durationMs < 1_000) {
    return `${durationMs} ms`;
  }

  if (durationMs < 60_000) {
    return `${(durationMs / 1_000).toFixed(1)} s`;
  }

  if (durationMs < 3_600_000) {
    return `${(durationMs / 60_000).toFixed(1)} min`;
  }

  const hours = Math.floor(durationMs / 3_600_000);
  const minutes = Math.round((durationMs % 3_600_000) / 60_000);

  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}
