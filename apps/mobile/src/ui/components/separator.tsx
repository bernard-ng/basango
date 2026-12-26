import { StyleSheet } from "react-native";
import { YStack } from "tamagui";

type SeparatorProps = { inset?: number };

/** A line between two rows, as thin as the screen can draw it. It starts where the text of the rows starts. */
export function Separator({ inset = 0 }: SeparatorProps) {
  return (
    <YStack backgroundColor="$separator" height={StyleSheet.hairlineWidth} marginLeft={inset} />
  );
}
