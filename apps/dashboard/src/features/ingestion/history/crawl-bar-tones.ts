export type CrawlBarTone = "active" | "elevated" | "failed" | "normal" | "slow";

/** The bar of a run: its state first, then how long it took against the slowest one on screen. */
export const crawlBarClassNames: Record<CrawlBarTone, string> = {
  active: "border-info/60 bg-info/25",
  elevated: "border-warning/50 bg-warning/15",
  failed: "border-danger/60 bg-danger/25",
  normal: "border-success/50 bg-success/20",
  slow: "border-warning bg-warning/60",
};
