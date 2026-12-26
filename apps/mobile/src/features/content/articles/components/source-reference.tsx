import { XStack } from "tamagui";

import { formatRelativeTime } from "#mobile/features/content/shared/format-relative-time";
import type { ArticleOverview } from "#mobile/features/content/types";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { Text } from "#mobile/ui/components/text";

type SourceReferenceProps = {
  publishedAt: Date;
  source: ArticleOverview["source"];
};

/** Who published an article and when, on one line. A long name gives way to the date. */
export function SourceReference({ publishedAt, source }: SourceReferenceProps) {
  const name = source.displayName ?? source.name;

  return (
    <XStack alignItems="center" gap={6}>
      <SourceAvatar name={name} size="tiny" />
      <Text color="$color" flexShrink={1} fontWeight="500" numberOfLines={1} variant="caption">
        {name}
      </Text>
      <Text flexShrink={0} variant="caption">
        · {formatRelativeTime(publishedAt)}
      </Text>
    </XStack>
  );
}
