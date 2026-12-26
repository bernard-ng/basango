import { useRouter } from "expo-router";
import { YStack } from "tamagui";

import { LegalNotice } from "#mobile/features/identity/auth/components/legal-notice";
import { Button } from "#mobile/ui/components/button";
import { LogoMark } from "#mobile/ui/components/logo-mark";
import { Screen } from "#mobile/ui/components/screen";
import { Text } from "#mobile/ui/components/text";

export function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen alignItems="center" paddingHorizontal={20}>
      <YStack alignItems="center" flex={1} gap={24} justifyContent="center" maxWidth={340}>
        <LogoMark />
        <YStack gap={8}>
          <Text textAlign="center" variant="display">
            Bienvenue sur Basango
          </Text>
          <Text color="$mutedColor" textAlign="center">
            L’actualité congolaise et internationale, réunie en un seul endroit.
          </Text>
        </YStack>
      </YStack>

      <YStack gap={12} maxWidth={420} paddingBottom={12} width="100%">
        <Button onPress={() => router.push("/(auth)/sign-up")}>Créer un compte</Button>
        <Button onPress={() => router.push("/(auth)/sign-in")} variant="secondary">
          Se connecter
        </Button>
        <YStack paddingTop={8}>
          <LegalNotice />
        </YStack>
      </YStack>
    </Screen>
  );
}
