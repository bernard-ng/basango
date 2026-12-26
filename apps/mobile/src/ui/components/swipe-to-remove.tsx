import type { ReactNode } from "react";
import Swipeable, { type SwipeableMethods } from "react-native-gesture-handler/ReanimatedSwipeable";
import { YStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";

type SwipeToRemoveProps = {
  children: ReactNode;
  label: string;
  onRemove: () => void;
};

/** A row that a swipe to the left can remove. The gesture is not visible, so the action must also be somewhere else. */
export function SwipeToRemove({ children, label, onRemove }: SwipeToRemoveProps) {
  function renderAction(_progress: unknown, _translation: unknown, methods: SwipeableMethods) {
    function handleRemove() {
      methods.close();
      onRemove();
    }

    return (
      <YStack
        accessibilityLabel={label}
        accessibilityRole="button"
        accessible
        alignItems="center"
        backgroundColor="$destructive"
        justifyContent="center"
        onPress={handleRemove}
        pressStyle={{ backgroundColor: "$destructivePress" }}
        width={92}
      >
        <Text color="white" variant="label">
          {label}
        </Text>
      </YStack>
    );
  }

  return (
    <Swipeable friction={1.5} overshootRight={false} renderRightActions={renderAction}>
      {children}
    </Swipeable>
  );
}
