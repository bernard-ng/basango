import { Image } from "expo-image";
import { XStack, YStack } from "tamagui";

import { ArticleLink } from "#mobile/features/content/articles/components/article-link";
import { SourceReference } from "#mobile/features/content/articles/components/source-reference";
import { formatRelativeTime } from "#mobile/features/content/shared/format-relative-time";
import { toPlainText } from "#mobile/features/content/shared/to-plain-text";
import type { ArticleOverview } from "#mobile/features/content/types";
import { Text } from "#mobile/ui/components/text";
import { fieldRadius, screenGutter } from "#mobile/ui/layout";

type ArticleCardProps = {
  article: ArticleOverview;
  onRemove?: () => void;
  showSource?: boolean;
};

/** An article in a list. The row goes from edge to edge, so that a press highlights all of it. */
export function ArticleCard({ article, onRemove, showSource = true }: ArticleCardProps) {
  return (
    <ArticleLink article={article} onRemove={onRemove}>
      <XStack
        alignItems="flex-start"
        backgroundColor="$background"
        gap={12}
        paddingHorizontal={screenGutter}
        paddingVertical={12}
        pressStyle={{ backgroundColor: "$rowPress" }}
      >
        <YStack flex={1} gap={5}>
          {showSource ? (
            <SourceReference publishedAt={article.publishedAt} source={article.source} />
          ) : (
            <Text variant="caption">{formatRelativeTime(article.publishedAt)}</Text>
          )}
          <YStack gap={3}>
            <Text numberOfLines={3} variant="headline">
              {toPlainText(article.title)}
            </Text>
            {article.excerpt ? (
              <Text numberOfLines={2} variant="caption">
                {toPlainText(article.excerpt)}
              </Text>
            ) : null}
          </YStack>
        </YStack>
        {article.image ? (
          <Image
            contentFit="cover"
            source={{ uri: article.image }}
            style={{ borderRadius: fieldRadius, height: 72, width: 72 }}
            transition={180}
          />
        ) : null}
      </XStack>
    </ArticleLink>
  );
}
