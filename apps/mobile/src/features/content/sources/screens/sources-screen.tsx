import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SearchIcon } from "lucide-react-native";
import { useState } from "react";
import { ScrollView } from "react-native";

import { useTRPC } from "#mobile/application/trpc/client";
import { SourceRow, sourceRowInset } from "#mobile/features/content/sources/components/source-row";
import type { Source } from "#mobile/features/content/types";
import { GroupedSection } from "#mobile/ui/components/grouped-list";
import { EmptyState, ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { useRefreshControl } from "#mobile/ui/hooks/use-refresh-control";
import { screenBottomPadding, screenGutter, sectionGap } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

export function SourcesScreen() {
  const colors = useAppColors();
  const trpc = useTRPC();
  const [search, setSearch] = useState("");
  const sources = useQuery(
    trpc.public.sources.list.queryOptions({
      limit: 100,
      page: 1,
      search: search.trim() || undefined,
    }),
  );
  const followedSources = useQuery(
    trpc.public.sources.list.queryOptions({ followedOnly: true, limit: 100, page: 1 }),
  );

  const sourceItems = sources.data?.items ?? [];
  const followedItems = followedSources.data?.items ?? [];
  const followedIds = new Set(followedItems.map((source) => source.id));
  const discoveryItems = sourceItems.filter((source) => !followedIds.has(source.id));
  const isSearching = search.trim().length > 0;

  function refetchSources() {
    return Promise.all([sources.refetch(), followedSources.refetch()]);
  }

  const refreshControl = useRefreshControl(refetchSources);

  return (
    <>
      <Stack.SearchBar
        hideWhenScrolling={false}
        onChangeText={(event) => setSearch(event.nativeEvent.text)}
        placeholder="Rechercher une source"
        placement="integratedButton"
      />
      <ScrollView
        contentContainerStyle={{
          gap: sectionGap,
          paddingBottom: screenBottomPadding,
          paddingHorizontal: screenGutter,
          paddingTop: 8,
        }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        refreshControl={refreshControl}
        style={{ backgroundColor: colors.groupedBackground, flex: 1 }}
      >
        {sources.isPending || followedSources.isPending ? (
          <LoadingState label="Chargement des sources…" />
        ) : sources.isError || followedSources.isError ? (
          <ErrorState onRetry={() => void refetchSources()} />
        ) : sourceItems.length === 0 ? (
          <EmptyState
            description="Aucune source ne correspond à votre recherche."
            icon={SearchIcon}
            title="Aucun résultat"
          />
        ) : isSearching ? (
          <SourceSection sources={sourceItems} title="Résultats" />
        ) : (
          <>
            <SourceSection sources={followedItems} title="Sources suivies" />
            <SourceSection
              sources={discoveryItems}
              title={followedItems.length > 0 ? "À découvrir" : "Toutes les sources"}
            />
          </>
        )}
      </ScrollView>
    </>
  );
}

type SourceSectionProps = { sources: Source[]; title: string };

function SourceSection({ sources, title }: SourceSectionProps) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <GroupedSection separatorInset={sourceRowInset} title={title}>
      {sources.map((source) => (
        <SourceRow key={source.id} source={source} />
      ))}
    </GroupedSection>
  );
}
