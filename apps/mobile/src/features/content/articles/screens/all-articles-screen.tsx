import { Stack } from "expo-router";
import { SearchIcon } from "lucide-react-native";
import { useState } from "react";
import { YStack } from "tamagui";

import { EmptyState } from "#mobile/ui/components/status-state";

import { ArticleCategoryFilter } from "../components/article-category-filter";
import { ArticleList } from "../components/article-list";
import { useInfiniteArticles } from "../hooks/use-infinite-articles";

export function AllArticlesScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>();
  const normalizedSearch = search.trim();
  const hasActiveFilters = normalizedSearch.length > 0 || selectedCategoryId !== undefined;
  const feed = useInfiniteArticles({
    categoryId: selectedCategoryId,
    search: normalizedSearch || undefined,
  });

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
          ) : (
            <EmptyState
              description="Les prochaines publications apparaîtront ici."
              title="Aucune actualité"
            />
          )
        }
        feed={feed}
        header={
          <YStack paddingVertical={8}>
            <ArticleCategoryFilter
              onChange={setSelectedCategoryId}
              selectedCategoryId={selectedCategoryId}
            />
          </YStack>
        }
      />
    </>
  );
}
