import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams } from "expo-router";
import { Linking } from "react-native";
import { XStack, YStack } from "tamagui";

import { useTRPC } from "#mobile/application/trpc/client";
import { ArticleCard } from "#mobile/features/content/articles/components/article-card";
import { ArticleList } from "#mobile/features/content/articles/components/article-list";
import { useInfiniteArticles } from "#mobile/features/content/articles/hooks/use-infinite-articles";
import { formatArticlesCount } from "#mobile/features/content/shared/format-articles-count";
import { FollowButton } from "#mobile/features/content/sources/components/follow-button";
import type { Source } from "#mobile/features/content/types";
import { Screen } from "#mobile/ui/components/screen";
import { SectionHeader } from "#mobile/ui/components/section-header";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { EmptyState, ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { Text } from "#mobile/ui/components/text";
import { screenGutter } from "#mobile/ui/layout";

export function SourceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const trpc = useTRPC();
  const source = useQuery(trpc.public.sources.get.queryOptions({ id }));
  const articleFeed = useInfiniteArticles({ sourceId: id });

  function refetchSource() {
    return Promise.all([source.refetch(), articleFeed.refetch()]);
  }

  if (source.isPending || articleFeed.isPending) {
    return (
      <Screen hasNativeHeader>
        <LoadingState label="Chargement de la source…" />
      </Screen>
    );
  }

  if (source.isError || (articleFeed.isError && articleFeed.articles.length === 0)) {
    return (
      <Screen hasNativeHeader>
        <ErrorState onRetry={() => void refetchSource()} />
      </Screen>
    );
  }

  return (
    <Screen hasNativeHeader>
      <SourceToolbar source={source.data} />
      <ArticleList
        emptyState={
          <EmptyState
            description="Les prochaines publications apparaîtront ici."
            title="Aucun article"
          />
        }
        feed={articleFeed}
        header={
          <YStack gap={20} paddingHorizontal={screenGutter} paddingTop={8}>
            <SourceIdentity source={source.data} />
            <SectionHeader title="Dernières publications" />
          </YStack>
        }
        onRefresh={refetchSource}
        renderArticle={(article) => <ArticleCard article={article} showSource={false} />}
      />
    </Screen>
  );
}

type SourceIdentityProps = { source: Source };

function SourceIdentity({ source }: SourceIdentityProps) {
  const name = source.displayName ?? source.name;

  return (
    <YStack gap={12}>
      <XStack alignItems="center" gap={14}>
        <SourceAvatar name={name} size="large" />
        <YStack flex={1} gap={2}>
          <Text numberOfLines={2} variant="heading">
            {name}
          </Text>
          <Text variant="caption">{formatArticlesCount(source.articlesCount)}</Text>
        </YStack>
        <FollowButton source={source} />
      </XStack>
      {source.description ? <Text color="$mutedColor">{source.description}</Text> : null}
    </YStack>
  );
}

type SourceToolbarProps = {
  source: Source;
};

function SourceToolbar({ source }: SourceToolbarProps) {
  return (
    <Stack.Toolbar placement="right">
      <Stack.Toolbar.Button
        accessibilityLabel="Ouvrir le site"
        icon="safari"
        onPress={() => void Linking.openURL(source.url)}
      />
    </Stack.Toolbar>
  );
}
