import { XStack, YStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";

/** What a status means. "neutral" is for a state that is neither good nor bad news. */
export type StatusTone = "danger" | "info" | "neutral" | "success" | "warning";

const dotColors = {
  danger: "$danger",
  info: "$info",
  neutral: "$neutral",
  success: "$success",
  warning: "$warning",
} as const satisfies Record<StatusTone, string>;

type StatusDotProps = {
  children: string;
  tone: StatusTone;
};

/** A status: only the dot has the color, the label keeps the color of the text around it. */
export function StatusDot({ children, tone }: StatusDotProps) {
  return (
    <XStack alignItems="center" gap={6}>
      <YStack backgroundColor={dotColors[tone]} borderRadius={4} height={7} width={7} />
      <Text color="$mutedColor" variant="label">
        {children}
      </Text>
    </XStack>
  );
}
