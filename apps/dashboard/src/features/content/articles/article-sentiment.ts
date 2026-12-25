import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import type { StatusTone } from "@basango/ui/components/status-dot";

type ArticleSentiment = RouterOutputs["articles"]["getById"]["sentiment"];

export const sentimentLabels: Record<ArticleSentiment, string> = {
  negative: "Negative",
  neutral: "Neutral",
  positive: "Positive",
};

export const sentimentTones: Record<ArticleSentiment, StatusTone> = {
  negative: "danger",
  neutral: "neutral",
  positive: "success",
};
