import { Link } from "expo-router";
import { XStack, YStack } from "tamagui";

import { formatArticlesCount } from "#mobile/features/content/shared/format-articles-count";
import { FollowButton } from "#mobile/features/content/sources/components/follow-button";
import type { Source } from "#mobile/features/content/types";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { Text } from "#mobile/ui/components/text";

type SourceRowProps = { source: Source };

/** Where the name starts, which is also where the lines of the list start. */
export const sourceRowInset = 62;

export function SourceRow({ source }: SourceRowProps) {
  const name = source.displayName ?? source.name;

  return (
    <XStack alignItems="center" paddingRight={12}>
      <Link asChild href={{ params: { id: source.id }, pathname: "/(app)/(tabs)/sources/[id]" }}>
        <XStack
          accessibilityRole="link"
          accessible
          alignItems="center"
          flex={1}
          gap={12}
          paddingLeft={16}
          paddingVertical={8}
          pressStyle={{ opacity: 0.5 }}
        >
          <SourceAvatar name={name} />
          <YStack flex={1}>
            <Text fontWeight="500" numberOfLines={1}>
              {name}
            </Text>
            <Text numberOfLines={1} variant="caption">
              {formatArticlesCount(source.articlesCount)}
            </Text>
          </YStack>
        </XStack>
      </Link>
      <FollowButton source={source} />
    </XStack>
  );
}
