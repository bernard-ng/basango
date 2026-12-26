import type { LucideIcon } from "lucide-react-native";
import { AlertCircleIcon, InboxIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { Spinner, YStack } from "tamagui";

import { Button } from "#mobile/ui/components/button";
import { Text } from "#mobile/ui/components/text";
import { fieldRadius } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Chargement…" }: LoadingStateProps) {
  return (
    <YStack
      accessibilityLabel={label}
      accessible
      alignItems="center"
      flex={1}
      justifyContent="center"
      padding={48}
    >
      <Spinner color="$mutedColor" size="small" />
    </YStack>
  );
}

type EmptyStateProps = {
  description: string;
  icon?: LucideIcon;
  title: string;
};

export function EmptyState({ description, icon = InboxIcon, title }: EmptyStateProps) {
  return <StateMessage description={description} icon={icon} title={title} />;
}

type ErrorStateProps = {
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({
  description = "Une erreur est survenue. Réessayez dans un instant.",
  onRetry,
}: ErrorStateProps) {
  return (
    <StateMessage description={description} icon={AlertCircleIcon} title="Impossible de charger">
      {onRetry ? (
        <Button alignSelf="center" onPress={onRetry} size="small" variant="secondary">
          Réessayer
        </Button>
      ) : null}
    </StateMessage>
  );
}

type StateMessageProps = {
  children?: ReactNode;
  description: string;
  icon: LucideIcon;
  title: string;
};

function StateMessage({ children, description, icon: StateIcon, title }: StateMessageProps) {
  const colors = useAppColors();

  return (
    <YStack alignItems="center" flex={1} gap={16} justifyContent="center" padding={32}>
      <YStack
        alignItems="center"
        backgroundColor="$controlActive"
        borderRadius={fieldRadius}
        height={48}
        justifyContent="center"
        width={48}
      >
        <StateIcon color={colors.mutedColor} size={22} strokeWidth={1.8} />
      </YStack>
      <YStack gap={4} maxWidth={300}>
        <Text textAlign="center" variant="title">
          {title}
        </Text>
        <Text color="$mutedColor" textAlign="center">
          {description}
        </Text>
      </YStack>
      {children}
    </YStack>
  );
}
