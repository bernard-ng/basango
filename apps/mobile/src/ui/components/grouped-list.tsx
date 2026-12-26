import { CheckIcon, ChevronRightIcon } from "lucide-react-native";
import { Children, type ReactNode } from "react";
import { XStack, YStack } from "tamagui";

import { Separator } from "#mobile/ui/components/separator";
import { Text } from "#mobile/ui/components/text";
import { cardRadius } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

const rowPadding = 16;

type GroupedSectionProps = {
  children: ReactNode;
  footer?: string;
  /** Where the text of the rows starts, after an icon or an avatar. The lines between the rows start there too. */
  separatorInset?: number;
  title?: string;
};

/** Rows that belong together, on one card. It draws the lines between them. */
export function GroupedSection({
  children,
  footer,
  separatorInset = rowPadding,
  title,
}: GroupedSectionProps) {
  return (
    <YStack gap={6}>
      {title ? (
        <Text
          accessibilityRole="header"
          color="$mutedColor"
          marginHorizontal={rowPadding}
          variant="label"
        >
          {title}
        </Text>
      ) : null}
      <YStack backgroundColor="$card" borderRadius={cardRadius} overflow="hidden">
        {Children.toArray(children).map((row, index) => (
          <YStack key={typeof row === "object" && "key" in row ? row.key : index}>
            {index > 0 ? <Separator inset={separatorInset} /> : null}
            {row}
          </YStack>
        ))}
      </YStack>
      {footer ? (
        <Text marginHorizontal={rowPadding} variant="caption">
          {footer}
        </Text>
      ) : null}
    </YStack>
  );
}

type GroupedRowProps = {
  accessibilityHint?: string;
  destructive?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  /** Set it on a row that is one of several choices: the current one has a check instead of an arrow. */
  isSelected?: boolean;
  label: string;
  onPress?: () => void;
  subtitle?: string;
  trailing?: ReactNode;
  value?: string;
};

export function GroupedRow({
  accessibilityHint,
  destructive = false,
  disabled = false,
  icon,
  isSelected,
  label,
  onPress,
  subtitle,
  trailing,
  value,
}: GroupedRowProps) {
  const colors = useAppColors();
  const isChoice = isSelected !== undefined;
  const hasDisclosure = Boolean(onPress) && !isChoice && !destructive && !trailing;

  return (
    <XStack
      accessibilityHint={accessibilityHint}
      accessibilityLabel={[label, value ?? subtitle].filter(Boolean).join(", ")}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityState={{ disabled, selected: isSelected }}
      accessible={Boolean(onPress)}
      alignItems="center"
      disabled={disabled}
      gap={12}
      minHeight={44}
      onPress={onPress}
      paddingHorizontal={rowPadding}
      paddingVertical={8}
      pressStyle={onPress ? { backgroundColor: "$rowPress" } : undefined}
    >
      {icon}
      <YStack flex={1} gap={2}>
        <Text color={destructive ? "$danger" : "$color"} numberOfLines={1}>
          {label}
        </Text>
        {subtitle ? (
          <Text numberOfLines={2} variant="caption">
            {subtitle}
          </Text>
        ) : null}
      </YStack>
      {value ? (
        <Text color="$mutedColor" flexShrink={1} maxWidth="60%" numberOfLines={1} textAlign="right">
          {value}
        </Text>
      ) : null}
      {trailing}
      {isSelected ? <CheckIcon color={colors.link} size={18} strokeWidth={2.4} /> : null}
      {hasDisclosure ? <ChevronRightIcon color={colors.neutral} size={16} strokeWidth={2} /> : null}
    </XStack>
  );
}
