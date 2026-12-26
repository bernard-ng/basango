import type { ReactElement } from "react";
import { FlatList } from "react-native";

import type { ArticleOverview } from "#mobile/features/content/types";
import { Separator } from "#mobile/ui/components/separator";
import { ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { useRefreshControl } from "#mobile/ui/hooks/use-refresh-control";
import { screenBottomPadding, screenGutter } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

import { ArticleCard } from "./article-card";
import { ArticleListFooter } from "./article-list-footer";

/** What a list needs from an infinite query, whatever the articles belong to. */
type ArticleFeed = {
  articles: ArticleOverview[];
  isError: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  isPending: boolean;
  loadNextPage: () => void;
  refetch: () => Promise<unknown>;
};

type ArticleListProps = {
  emptyState: ReactElement | null;
  feed: ArticleFeed;
  header?: ReactElement;
  onRefresh?: () => Promise<unknown>;
  renderArticle?: (article: ArticleOverview) => ReactElement;
};

/** Articles from edge to edge, which load as the reader scrolls. */
export function ArticleList({
  emptyState,
  feed,
  header,
  onRefresh = feed.refetch,
  renderArticle = (article) => <ArticleCard article={article} />,
}: ArticleListProps) {
  const colors = useAppColors();
  const refreshControl = useRefreshControl(onRefresh);

  return (
    <FlatList
      contentContainerStyle={{ paddingBottom: screenBottomPadding }}
      contentInsetAdjustmentBehavior="automatic"
      data={feed.articles}
      ItemSeparatorComponent={() => <Separator inset={screenGutter} />}
      keyboardDismissMode="on-drag"
      keyExtractor={(article) => article.id}
      ListEmptyComponent={
        feed.isPending ? (
          <LoadingState />
        ) : feed.isError ? (
          <ErrorState onRetry={() => void feed.refetch()} />
        ) : (
          emptyState
        )
      }
      ListFooterComponent={
        <ArticleListFooter
          hasError={feed.isFetchNextPageError}
          isLoading={feed.isFetchingNextPage}
          onRetry={feed.loadNextPage}
        />
      }
      ListHeaderComponent={header}
      onEndReached={feed.loadNextPage}
      onEndReachedThreshold={0.6}
      refreshControl={refreshControl}
      renderItem={({ item }) => renderArticle(item)}
      style={{ backgroundColor: colors.background, flex: 1 }}
    />
  );
}
