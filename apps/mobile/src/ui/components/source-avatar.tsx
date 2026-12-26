import { YStack } from "tamagui";

import { Text } from "#mobile/ui/components/text";

type SourceAvatarProps = {
  name: string;
  size?: keyof typeof avatarSizes;
};

const avatarSizes = {
  large: { dimension: 52, fontSize: 18 },
  medium: { dimension: 34, fontSize: 12 },
  small: { dimension: 28, fontSize: 11 },
  tiny: { dimension: 18, fontSize: 8 },
} as const;

/** The initials of a source or a reader. They are neutral, so that a list of sources stays quiet. The name is always beside them. */
export function SourceAvatar({ name, size = "medium" }: SourceAvatarProps) {
  const initials = name
    .split(/[.\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toLocaleUpperCase("fr-CD"))
    .join("");
  const { dimension, fontSize } = avatarSizes[size];

  return (
    <YStack
      accessibilityElementsHidden
      alignItems="center"
      backgroundColor="$controlActive"
      borderRadius={dimension / 2}
      height={dimension}
      importantForAccessibility="no-hide-descendants"
      justifyContent="center"
      width={dimension}
    >
      <Text
        allowFontScaling={false}
        color="$mutedColor"
        fontSize={fontSize}
        fontWeight="600"
        letterSpacing={0}
        lineHeight={fontSize * 1.3}
      >
        {initials || "B"}
      </Text>
    </YStack>
  );
}
