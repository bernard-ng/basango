import { ChevronRightIcon } from "lucide-react-native";
import { XStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";
import { useAppColors } from "#mobile/ui/theme";

type SectionHeaderProps = {
  actionLabel?: string;
  onAction?: () => void;
  title: string;
};

export function SectionHeader({ actionLabel = "Voir tout", onAction, title }: SectionHeaderProps) {
  const colors = useAppColors();

  return (
    <XStack alignItems="center" gap={16} justifyContent="space-between" minHeight={36}>
      <Text flexShrink={1} numberOfLines={1} variant="heading">
        {title}
      </Text>
      {onAction ? (
        <XStack
          accessibilityLabel={`${actionLabel} : ${title}`}
          accessibilityRole="button"
          accessible
          alignItems="center"
          gap={2}
          hitSlop={10}
          onPress={onAction}
          paddingVertical={6}
          pressStyle={{ opacity: 0.5 }}
        >
          <Text color="$mutedColor" variant="label">
            {actionLabel}
          </Text>
          <ChevronRightIcon color={colors.mutedColor} size={14} strokeWidth={2} />
        </XStack>
      ) : null}
    </XStack>
  );
}
