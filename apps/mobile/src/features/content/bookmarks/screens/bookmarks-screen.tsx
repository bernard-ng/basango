import { useQuery } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { BookmarkIcon } from "lucide-react-native";
import { ScrollView } from "react-native";

import { useTRPC } from "#mobile/application/trpc/client";
import { describeBookmark } from "#mobile/features/content/bookmarks/describe-bookmark";
import { GroupedRow, GroupedSection } from "#mobile/ui/components/grouped-list";
import { EmptyState, ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { useRefreshControl } from "#mobile/ui/hooks/use-refresh-control";
import { screenBottomPadding, screenGutter, sectionGap } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

export function BookmarksScreen() {
  const colors = useAppColors();
  const router = useRouter();
  const trpc = useTRPC();
  const bookmarks = useQuery(trpc.public.bookmarks.list.queryOptions({ limit: 100, page: 1 }));
  const refreshControl = useRefreshControl(bookmarks.refetch);
  const bookmarkItems = bookmarks.data?.items ?? [];

  return (
    <>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          accessibilityLabel="Créer un signet"
          icon="plus"
          onPress={() => router.push("/(app)/(tabs)/bookmarks/form")}
        />
      </Stack.Toolbar>
      <ScrollView
        contentContainerStyle={{
          gap: sectionGap,
          paddingBottom: screenBottomPadding,
          paddingHorizontal: screenGutter,
          paddingTop: 8,
        }}
        contentInsetAdjustmentBehavior="automatic"
        refreshControl={refreshControl}
        style={{ backgroundColor: colors.groupedBackground, flex: 1 }}
      >
        {bookmarks.isPending ? (
          <LoadingState label="Chargement des signets…" />
        ) : bookmarks.isError ? (
          <ErrorState onRetry={() => void bookmarks.refetch()} />
        ) : bookmarkItems.length === 0 ? (
          <EmptyState
            description="Créez une collection, puis ajoutez-y des articles."
            icon={BookmarkIcon}
            title="Aucun signet"
          />
        ) : (
          <GroupedSection>
            {bookmarkItems.map((bookmark) => (
              <GroupedRow
                key={bookmark.id}
                label={bookmark.name}
                onPress={() =>
                  router.push({
                    params: { id: bookmark.id },
                    pathname: "/(app)/(tabs)/bookmarks/[id]",
                  })
                }
                subtitle={describeBookmark(bookmark)}
              />
            ))}
          </GroupedSection>
        )}
      </ScrollView>
    </>
  );
}
