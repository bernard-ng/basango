import { Trash2Icon } from "lucide-react-native";
import { XStack, YStack } from "tamagui";

import { formatRelativeTime } from "#mobile/features/content/shared/format-relative-time";
import type { Comment } from "#mobile/features/content/types";
import { IconButton } from "#mobile/ui/components/icon-button";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { Text } from "#mobile/ui/components/text";
import { useAppColors } from "#mobile/ui/theme";

type CommentItemProps = {
  comment: Comment;
  /** Only the reader who wrote the comment can delete it. */
  onDelete?: () => void;
};

export function CommentItem({ comment, onDelete }: CommentItemProps) {
  const colors = useAppColors();

  return (
    <XStack gap={12}>
      <SourceAvatar name={comment.author.name} size="small" />
      <YStack flex={1} gap={2}>
        <XStack alignItems="center" gap={6} minHeight={18}>
          <Text flexShrink={1} numberOfLines={1} variant="label">
            {comment.author.name}
          </Text>
          <Text flexShrink={0} variant="caption">
            · {formatRelativeTime(comment.createdAt)}
          </Text>
        </XStack>
        <Text selectable>{comment.content}</Text>
      </YStack>
      {onDelete ? (
        <IconButton
          accessibilityLabel="Supprimer le commentaire"
          height={32}
          hitSlop={8}
          marginTop={-6}
          onPress={onDelete}
          width={32}
        >
          <Trash2Icon color={colors.mutedColor} size={17} strokeWidth={1.8} />
        </IconButton>
      ) : null}
    </XStack>
  );
}
