import type { Delta } from "@basango/domain/models";

/** The change against the previous period, in percent with one decimal. */
export function deltaTrend({ percentage }: Delta): number {
  return Math.round(percentage * 10) / 10;
}
