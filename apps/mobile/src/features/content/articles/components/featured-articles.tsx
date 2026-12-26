import { FlatList, useWindowDimensions } from "react-native";

import type { ArticleOverview } from "#mobile/features/content/types";
import { screenGutter } from "#mobile/ui/layout";

import { FeaturedArticleCard } from "./featured-article-card";

const cardGap = 12;
const maximumCardWidth = 360;

type FeaturedArticlesProps = { articles: ArticleOverview[] };

/** The front page: one card at a time, and the edge of the next one. */
export function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width * 0.8, maximumCardWidth);

  return (
    <FlatList
      contentContainerStyle={{ gap: cardGap, paddingHorizontal: screenGutter }}
      data={articles}
      decelerationRate="fast"
      horizontal
      keyExtractor={(article) => article.id}
      renderItem={({ item }) => <FeaturedArticleCard article={item} width={cardWidth} />}
      showsHorizontalScrollIndicator={false}
      snapToInterval={cardWidth + cardGap}
    />
  );
}
