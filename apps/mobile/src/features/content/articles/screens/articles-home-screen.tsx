import { Stack, useRouter } from "expo-router";
import { SearchIcon } from "lucide-react-native";
import { useState } from "react";
import { YStack } from "tamagui";

import { SectionHeader } from "#mobile/ui/components/section-header";
import { EmptyState } from "#mobile/ui/components/status-state";
import { screenGutter, sectionGap } from "#mobile/ui/layout";

import { ArticleCategoryFilter } from "../components/article-category-filter";
import { ArticleList } from "../components/article-list";
import { FeaturedArticles } from "../components/featured-articles";
import { useInfiniteArticles } from "../hooks/use-infinite-articles";

const featuredCount = 5;

export function ArticlesHomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>();
  const normalizedSearch = search.trim();
  const hasActiveFilters = normalizedSearch.length > 0 || selectedCategoryId !== undefined;
  const feed = useInfiniteArticles({
    categoryId: selectedCategoryId,
    search: normalizedSearch || undefined,
  });

  // A search or a category answers with one plain list. Without them the first articles make the front page.
  const featuredArticles = hasActiveFilters ? [] : feed.articles.slice(0, featuredCount);
  const listedArticles = hasActiveFilters ? feed.articles : feed.articles.slice(featuredCount);

  function openAllArticles() {
    router.push("/(app)/(tabs)/articles/all");
  }

  return (
    <>
      <Stack.SearchBar
        hideWhenScrolling={false}
        onChangeText={(event) => setSearch(event.nativeEvent.text)}
        placeholder="Rechercher une actualité"
        placement="integratedButton"
      />
      <ArticleList
        emptyState={
          hasActiveFilters ? (
            <EmptyState
              description="Essayez une autre recherche ou une autre catégorie."
              icon={SearchIcon}
              title="Aucune actualité trouvée"
            />
          ) : featuredArticles.length > 0 ? null : (
            <EmptyState
              description="Les prochaines publications apparaîtront ici."
              title="Aucune actualité"
            />
          )
        }
        feed={{ ...feed, articles: listedArticles }}
        header={
          <YStack gap={sectionGap - 8} paddingTop={8}>
            <ArticleCategoryFilter
              onChange={setSelectedCategoryId}
              selectedCategoryId={selectedCategoryId}
            />
            {featuredArticles.length > 0 ? (
              <YStack gap={4}>
                <YStack paddingHorizontal={screenGutter}>
                  <SectionHeader onAction={openAllArticles} title="À la une" />
                </YStack>
                <FeaturedArticles articles={featuredArticles} />
              </YStack>
            ) : null}
            {listedArticles.length > 0 ? (
              <YStack paddingHorizontal={screenGutter}>
                {hasActiveFilters ? (
                  <SectionHeader title="Résultats" />
                ) : (
                  <SectionHeader onAction={openAllArticles} title="Dernières actualités" />
                )}
              </YStack>
            ) : null}
          </YStack>
        }
      />
    </>
  );
}
