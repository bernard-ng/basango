import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouter } from "expo-router";
import type { ReactElement } from "react";
import { Alert } from "react-native";
import { YStack } from "tamagui";

import { useTRPC } from "#mobile/application/trpc/client";
import { shareArticle } from "#mobile/features/content/articles/share-article";
import { formatRelativeTime } from "#mobile/features/content/shared/format-relative-time";
import { toPlainText } from "#mobile/features/content/shared/to-plain-text";
import type { ArticleOverview } from "#mobile/features/content/types";

type ArticleLinkProps = {
  article: ArticleOverview;
  children: ReactElement;
  /** Set it where the article is in a collection that the reader can take it out of. */
  onRemove?: () => void;
};

/** Opens an article. On iOS a long press shows a preview of it, with its actions. */
export function ArticleLink({ article, children, onRemove }: ArticleLinkProps) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const trpc = useTRPC();

  // A list does not have the address of its articles.
  async function handleShare() {
    try {
      await shareArticle(
        await queryClient.fetchQuery(trpc.public.articles.get.queryOptions({ id: article.id })),
      );
    } catch {
      Alert.alert("Partage impossible", "Réessayez dans un instant.");
    }
  }

  function openArticle() {
    router.push({ params: { id: article.id }, pathname: "/(app)/(tabs)/articles/[id]" });
  }

  function openBookmarkPicker() {
    router.push({
      params: { articleId: article.id },
      pathname: "/(app)/(tabs)/articles/bookmark-picker",
    });
  }

  const actions = [
    {
      icon: "bookmark",
      label: "Ajouter aux signets",
      name: "bookmark",
      onPress: openBookmarkPicker,
    },
    {
      icon: "square.and.arrow.up",
      label: "Partager",
      name: "share",
      onPress: () => void handleShare(),
    },
    ...(onRemove
      ? [
          {
            destructive: true,
            icon: "bookmark.slash",
            label: "Retirer du signet",
            name: "remove",
            onPress: onRemove,
          } as const,
        ]
      : []),
  ] as const;

  // The native view of a link with a preview has no size, and VoiceOver skips what is in it. The view around it speaks for
  // the article, and has the actions of its menu.
  return (
    <YStack
      accessibilityActions={actions.map(({ label, name }) => ({ label, name }))}
      accessibilityLabel={[
        toPlainText(article.title),
        article.source.displayName ?? article.source.name,
        formatRelativeTime(article.publishedAt),
      ].join(", ")}
      accessibilityRole="link"
      accessible
      onAccessibilityAction={(event) =>
        actions.find(({ name }) => name === event.nativeEvent.actionName)?.onPress()
      }
      onAccessibilityTap={openArticle}
    >
      <Link asChild href={{ params: { id: article.id }, pathname: "/(app)/(tabs)/articles/[id]" }}>
        <Link.Trigger>{children}</Link.Trigger>
        <Link.Preview />
        <Link.Menu>
          {actions.map(({ icon, label, name, onPress, ...action }) => (
            <Link.MenuAction
              destructive={"destructive" in action}
              icon={icon}
              key={name}
              onPress={onPress}
            >
              {label}
            </Link.MenuAction>
          ))}
        </Link.Menu>
      </Link>
    </YStack>
  );
}
