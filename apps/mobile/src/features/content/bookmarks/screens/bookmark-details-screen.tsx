import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { BookmarkIcon } from "lucide-react-native";
import { Alert } from "react-native";
import { YStack } from "tamagui";

import { useTRPC } from "#mobile/application/trpc/client";
import { ArticleCard } from "#mobile/features/content/articles/components/article-card";
import { ArticleList } from "#mobile/features/content/articles/components/article-list";
import { describeBookmark } from "#mobile/features/content/bookmarks/describe-bookmark";
import { useInfiniteBookmarkArticles } from "#mobile/features/content/bookmarks/hooks/use-infinite-bookmark-articles";
import { Screen } from "#mobile/ui/components/screen";
import { EmptyState, ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { SwipeToRemove } from "#mobile/ui/components/swipe-to-remove";
import { Text } from "#mobile/ui/components/text";
import { screenGutter } from "#mobile/ui/layout";

export function BookmarkDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const bookmarks = useQuery(trpc.public.bookmarks.list.queryOptions({ limit: 100, page: 1 }));
  const articles = useInfiniteBookmarkArticles(id);
  const deleteBookmark = useMutation(
    trpc.public.bookmarks.delete.mutationOptions({
      onError(error) {
        Alert.alert("Suppression impossible", error.message || "Réessayez dans un instant.");
      },
      onSuccess() {
        void queryClient.invalidateQueries(trpc.public.bookmarks.list.queryFilter());
        router.back();
      },
    }),
  );
  const removeArticle = useMutation(
    trpc.public.bookmarks.removeArticle.mutationOptions({
      onError(error) {
        Alert.alert("Retrait impossible", error.message || "Réessayez dans un instant.");
      },
      onSuccess() {
        void articles.refetch();
        void queryClient.invalidateQueries(trpc.public.bookmarks.list.queryFilter());
      },
    }),
  );
  const bookmark = bookmarks.data?.items.find((item) => item.id === id);

  function handleDeleteBookmark() {
    Alert.alert("Supprimer ce signet ?", "La collection sera supprimée, pas ses articles.", [
      { style: "cancel", text: "Annuler" },
      {
        onPress: () => deleteBookmark.mutate({ id }),
        style: "destructive",
        text: "Supprimer",
      },
    ]);
  }

  function handleRemoveArticle(articleId: string) {
    Alert.alert("Retirer l’article ?", "Il ne figurera plus dans cette collection.", [
      { style: "cancel", text: "Annuler" },
      {
        onPress: () => removeArticle.mutate({ articleId, bookmarkId: id }),
        style: "destructive",
        text: "Retirer",
      },
    ]);
  }

  if (bookmarks.isPending || articles.isPending) {
    return (
      <Screen hasNativeHeader>
        <LoadingState label="Chargement du signet…" />
      </Screen>
    );
  }

  if (bookmarks.isError || (articles.isError && articles.articles.length === 0) || !bookmark) {
    return (
      <Screen hasNativeHeader>
        <ErrorState onRetry={() => void Promise.all([bookmarks.refetch(), articles.refetch()])} />
      </Screen>
    );
  }

  return (
    <Screen hasNativeHeader>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Menu accessibilityLabel="Actions du signet" icon="ellipsis">
          <Stack.Toolbar.MenuAction
            icon="pencil"
            onPress={() =>
              router.push({
                params: { bookmarkId: bookmark.id },
                pathname: "/(app)/(tabs)/bookmarks/form",
              })
            }
          >
            Modifier
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction
            destructive
            disabled={deleteBookmark.isPending}
            icon="trash"
            onPress={handleDeleteBookmark}
          >
            Supprimer
          </Stack.Toolbar.MenuAction>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>
      <ArticleList
        emptyState={
          <EmptyState
            description="Ouvrez un article et touchez l’icône de signet pour l’ajouter ici."
            icon={BookmarkIcon}
            title="Collection vide"
          />
        }
        feed={articles}
        header={
          <YStack gap={6} paddingBottom={12} paddingHorizontal={screenGutter} paddingTop={8}>
            <Text variant="display">{bookmark.name}</Text>
            {bookmark.description ? <Text color="$mutedColor">{bookmark.description}</Text> : null}
            <Text variant="caption">{describeBookmark(bookmark)}</Text>
          </YStack>
        }
        renderArticle={(article) => (
          <SwipeToRemove label="Retirer" onRemove={() => handleRemoveArticle(article.id)}>
            <ArticleCard article={article} onRemove={() => handleRemoveArticle(article.id)} />
          </SwipeToRemove>
        )}
      />
    </Screen>
  );
}
