import { Image } from "expo-image";
import { YStack } from "tamagui";

import { ArticleLink } from "#mobile/features/content/articles/components/article-link";
import { SourceReference } from "#mobile/features/content/articles/components/source-reference";
import { toPlainText } from "#mobile/features/content/shared/to-plain-text";
import type { ArticleOverview } from "#mobile/features/content/types";
import { LogoMark } from "#mobile/ui/components/logo-mark";
import { Text } from "#mobile/ui/components/text";
import { cardRadius } from "#mobile/ui/layout";

type FeaturedArticleCardProps = {
  article: ArticleOverview;
  width: number;
};

export function FeaturedArticleCard({ article, width }: FeaturedArticleCardProps) {
  return (
    <ArticleLink article={article}>
      <YStack
        backgroundColor="$card"
        borderColor="$borderColor"
        borderRadius={cardRadius}
        borderWidth={1}
        overflow="hidden"
        pressStyle={{ backgroundColor: "$rowPress" }}
        width={width}
      >
        <YStack
          alignItems="center"
          backgroundColor="$controlActive"
          height={(width * 9) / 16}
          justifyContent="center"
        >
          {article.image ? (
            <Image
              contentFit="cover"
              source={{ uri: article.image }}
              style={{ height: "100%", width: "100%" }}
              transition={180}
            />
          ) : (
            <LogoMark size="small" />
          )}
        </YStack>
        <YStack flex={1} gap={6} justifyContent="space-between" padding={12}>
          <Text minHeight={36} numberOfLines={2} variant="headline">
            {toPlainText(article.title)}
          </Text>
          <SourceReference publishedAt={article.publishedAt} source={article.source} />
        </YStack>
      </YStack>
    </ArticleLink>
  );
}
