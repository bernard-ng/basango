/** Colors that stay apart from their neighbors, on the light theme and on the dark one. */
const palette = [
  "#2b7fff",
  "#f59f3a",
  "#2eab6f",
  "#e2587a",
  "#8b6cf0",
  "#1fb0c4",
  "#c9a227",
  "#b0609f",
] as const;

const REST_COLOR = "var(--muted-foreground)";

/** The most used labels get a color each. The long tail shares a neutral one. */
export function labelColor(rank: number): string {
  return palette[rank] ?? REST_COLOR;
}
