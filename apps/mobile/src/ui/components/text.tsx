import type { ParagraphProps } from "tamagui";
import { Paragraph } from "tamagui";

export type TextVariant =
  | "body"
  | "caption"
  | "display"
  | "heading"
  | "headline"
  | "label"
  | "reading"
  | "title";

export type TextProps = Omit<ParagraphProps, "size"> & { variant?: TextVariant };

const variantProps = {
  body: { fontSize: 13, lineHeight: 20 },
  caption: { color: "$mutedColor", fontSize: 12, lineHeight: 16 },
  display: {
    accessibilityRole: "header",
    fontSize: 24,
    fontWeight: "600",
    letterSpacing: -0.3,
    lineHeight: 30,
  },
  heading: {
    accessibilityRole: "header",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: -0.2,
    lineHeight: 20,
  },
  headline: { fontSize: 13, fontWeight: "600", letterSpacing: -0.1, lineHeight: 18 },
  label: { fontSize: 13, fontWeight: "500", lineHeight: 18 },
  reading: { fontSize: 15, lineHeight: 25 },
  title: { fontSize: 15, fontWeight: "600", letterSpacing: -0.2, lineHeight: 20 },
} as const satisfies Record<TextVariant, ParagraphProps>;

/**
 * Text by role, at the sizes of the dashboard: 24 for a page, 15 for a part of it, 13 for what is read, 12 for what describes it.
 * A screen names the role and keeps its own sizes out of it.
 */
export function Text({ variant = "body", ...props }: TextProps) {
  return <Paragraph color="$color" {...variantProps[variant]} {...props} />;
}
