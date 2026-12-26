import { ScrollView } from "react-native";
import { XStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";
import { pillRadius, screenGutter } from "#mobile/ui/layout";

export type PillOption<TValue extends string> = { label: string; value: TValue };

type PillGroupProps<TValue extends string> = {
  label: string;
  onChange: (value: TValue) => void;
  options: readonly PillOption<TValue>[];
  value: TValue;
};

/** One choice among a few, on a line that scrolls from edge to edge. The current pill is filled, not colored. */
export function PillGroup<TValue extends string>({
  label,
  onChange,
  options,
  value,
}: PillGroupProps<TValue>) {
  return (
    <ScrollView
      accessibilityLabel={label}
      contentContainerStyle={{ gap: 6, paddingHorizontal: screenGutter }}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <XStack
            accessibilityLabel={option.label}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessible
            alignItems="center"
            backgroundColor={isSelected ? "$controlActive" : "$control"}
            borderColor={isSelected ? "$controlActive" : "$borderColor"}
            borderRadius={pillRadius}
            borderWidth={1}
            hitSlop={{ bottom: 7, top: 7 }}
            key={option.value}
            minHeight={30}
            onPress={() => onChange(option.value)}
            paddingHorizontal={12}
            paddingVertical={4}
            pressStyle={{ backgroundColor: "$controlActive" }}
          >
            <Text color={isSelected ? "$color" : "$mutedColor"} variant="label">
              {option.label}
            </Text>
          </XStack>
        );
      })}
    </ScrollView>
  );
}
