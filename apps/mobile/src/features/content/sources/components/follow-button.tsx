import { CheckIcon } from "lucide-react-native";

import { useSourceFollowAction } from "#mobile/features/content/sources/hooks/use-source-follow-action";
import type { Source } from "#mobile/features/content/types";
import { Button } from "#mobile/ui/components/button";
import { useAppColors } from "#mobile/ui/theme";

type FollowButtonProps = {
  source: Pick<Source, "displayName" | "followed" | "id" | "name">;
};

/** A list has one of these per row, so none of them has the primary color. */
export function FollowButton({ source }: FollowButtonProps) {
  const colors = useAppColors();
  const followAction = useSourceFollowAction(source);
  const name = source.displayName ?? source.name;

  return (
    <Button
      accessibilityLabel={source.followed ? `Ne plus suivre ${name}` : `Suivre ${name}`}
      icon={
        source.followed ? <CheckIcon color={colors.color} size={15} strokeWidth={2.4} /> : undefined
      }
      isLoading={followAction.isPending}
      minWidth={86}
      onPress={followAction.toggleFollow}
      size="small"
      variant={source.followed ? "ghost" : "secondary"}
    >
      {source.followed ? "Suivi" : "Suivre"}
    </Button>
  );
}
