import { Link } from "expo-router";
import { ChevronRightIcon } from "lucide-react-native";
import { XStack, YStack } from "tamagui";

import { formatPublicationDate } from "#mobile/features/content/shared/format-publication-date";
import type { ArticleDetails } from "#mobile/features/content/types";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { Text } from "#mobile/ui/components/text";
import { useAppColors } from "#mobile/ui/theme";

type ArticleBylineProps = {
  article: Pick<ArticleDetails, "publishedAt" | "readingTime" | "source">;
};

/** The source of an article, which opens its page, with the date and the reading time. */
export function ArticleByline({ article }: ArticleBylineProps) {
  const colors = useAppColors();
  const name = article.source.displayName ?? article.source.name;
  const details = [
    formatPublicationDate(article.publishedAt),
    article.readingTime ? `${article.readingTime} min de lecture` : undefined,
  ];

  return (
    <Link
      asChild
      href={{ params: { id: article.source.id }, pathname: "/(app)/(tabs)/sources/[id]" }}
    >
      <XStack
        accessibilityHint="Ouvre la page de la source"
        accessibilityRole="link"
        accessible
        alignItems="center"
        gap={12}
        pressStyle={{ opacity: 0.5 }}
      >
        <SourceAvatar name={name} />
        <YStack flex={1}>
          <Text numberOfLines={1} variant="label">
            {name}
          </Text>
          <Text numberOfLines={1} variant="caption">
            {details.filter(Boolean).join(" · ")}
          </Text>
        </YStack>
        <ChevronRightIcon color={colors.neutral} size={18} strokeWidth={2} />
      </XStack>
    </Link>
  );
}
