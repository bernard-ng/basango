import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Linking, ScrollView } from "react-native";
import { XStack, YStack } from "tamagui";

import { useTRPC } from "#mobile/application/trpc/client";
import { ArticleByline } from "#mobile/features/content/articles/components/article-byline";
import { shareArticle } from "#mobile/features/content/articles/share-article";
import { useArticleBookmarks } from "#mobile/features/content/bookmarks/hooks/use-article-bookmarks";
import { toParagraphs } from "#mobile/features/content/shared/to-paragraphs";
import { toPlainText } from "#mobile/features/content/shared/to-plain-text";
import { Button } from "#mobile/ui/components/button";
import { Screen } from "#mobile/ui/components/screen";
import { ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { Text } from "#mobile/ui/components/text";
import { cardRadius, screenBottomPadding, screenGutter } from "#mobile/ui/layout";

export function ArticleDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const trpc = useTRPC();
  const article = useQuery(trpc.public.articles.get.queryOptions({ id }));
  const articleBookmarks = useArticleBookmarks(id);

  function openComments() {
    router.push({ params: { articleId: id }, pathname: "/(app)/(tabs)/articles/comments" });
  }

  if (article.isPending) {
    return (
      <Screen hasNativeHeader>
        <LoadingState label="Chargement de l’article…" />
      </Screen>
    );
  }

  if (article.isError) {
    return (
      <Screen hasNativeHeader>
        <ErrorState onRetry={() => void article.refetch()} />
      </Screen>
    );
  }

  return (
    <Screen hasNativeHeader>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          accessibilityLabel={
            articleBookmarks.isBookmarked ? "Gérer les signets" : "Ajouter aux signets"
          }
          icon={articleBookmarks.isBookmarked ? "bookmark.fill" : "bookmark"}
          onPress={() =>
            router.push({
              params: { articleId: article.data.id },
              pathname: "/(app)/(tabs)/articles/bookmark-picker",
            })
          }
        />
        <Stack.Toolbar.Button
          accessibilityLabel="Partager l’article"
          icon="square.and.arrow.up"
          onPress={() => void shareArticle(article.data)}
        />
        <Stack.Toolbar.Menu accessibilityLabel="Actions de l’article" icon="ellipsis">
          <Stack.Toolbar.MenuAction icon="bubble.left" onPress={openComments}>
            Commentaires
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction
            icon="safari"
            onPress={() => void Linking.openURL(article.data.link)}
          >
            Ouvrir sur le site
          </Stack.Toolbar.MenuAction>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>

      <ScrollView
        contentContainerStyle={{
          gap: 16,
          paddingBottom: screenBottomPadding,
          paddingHorizontal: screenGutter,
          paddingTop: 12,
        }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <YStack gap={6}>
          {article.data.category ? (
            <Text variant="caption">{article.data.category.name}</Text>
          ) : null}
          <Text selectable variant="display">
            {toPlainText(article.data.title)}
          </Text>
        </YStack>

        <ArticleByline article={article.data} />

        {article.data.image ? (
          <Image
            contentFit="cover"
            source={{ uri: article.data.image }}
            style={{ aspectRatio: 16 / 9, borderRadius: cardRadius, width: "100%" }}
            transition={180}
          />
        ) : null}

        <YStack gap={14}>
          {toParagraphs(article.data.body).map((paragraph, index) => (
            <Text key={`${index}-${paragraph.slice(0, 24)}`} selectable variant="reading">
              {paragraph}
            </Text>
          ))}
        </YStack>

        <XStack gap={10} paddingTop={8}>
          <Button flex={1} onPress={openComments} variant="secondary">
            Commentaires
          </Button>
          <Button
            flex={1}
            onPress={() => void Linking.openURL(article.data.link)}
            variant="secondary"
          >
            Lire sur le site
          </Button>
        </XStack>
      </ScrollView>
    </Screen>
  );
}
