import type { LucideIcon } from "lucide-react-native";
import { MoonIcon, SmartphoneIcon, SunIcon } from "lucide-react-native";
import { Alert, ScrollView } from "react-native";
import { XStack, YStack } from "tamagui";

import {
  type AppearancePreference,
  appearanceLabels,
  useAppearance,
} from "#mobile/application/appearance";
import { authClient } from "#mobile/application/auth/auth-client";
import { GroupedRow, GroupedSection } from "#mobile/ui/components/grouped-list";
import { SourceAvatar } from "#mobile/ui/components/source-avatar";
import { StatusDot } from "#mobile/ui/components/status-dot";
import { LoadingState } from "#mobile/ui/components/status-state";
import { Text } from "#mobile/ui/components/text";
import { screenBottomPadding, screenGutter, sectionGap } from "#mobile/ui/layout";
import { useAppColors } from "#mobile/ui/theme";

const appearanceOptions = [
  { icon: SmartphoneIcon, value: "system" },
  { icon: SunIcon, value: "light" },
  { icon: MoonIcon, value: "dark" },
] as const satisfies readonly { icon: LucideIcon; value: AppearancePreference }[];

export function AccountScreen() {
  const { preference, setPreference } = useAppearance();
  const colors = useAppColors();
  const session = authClient.useSession();
  const user = session.data?.user;

  async function handleSignOut() {
    const result = await authClient.signOut();

    if (result.error) {
      Alert.alert("Déconnexion impossible", result.error.message ?? "Réessayez dans un instant.");
    }
  }

  function confirmSignOut() {
    Alert.alert("Se déconnecter ?", "Vous devrez vous reconnecter pour accéder à votre compte.", [
      { style: "cancel", text: "Annuler" },
      { onPress: () => void handleSignOut(), style: "destructive", text: "Se déconnecter" },
    ]);
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: sectionGap,
        paddingBottom: screenBottomPadding,
        paddingHorizontal: screenGutter,
        paddingTop: 8,
      }}
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: colors.groupedBackground, flex: 1 }}
    >
      {!user ? (
        <LoadingState label="Chargement du profil…" />
      ) : (
        <>
          <GroupedSection>
            <XStack alignItems="center" gap={14} padding={16}>
              <SourceAvatar name={user.name} size="large" />
              <YStack flex={1} gap={2}>
                <Text numberOfLines={1} variant="heading">
                  {user.name}
                </Text>
                <Text numberOfLines={1} variant="caption">
                  {user.email}
                </Text>
              </YStack>
            </XStack>
            <GroupedRow
              label="Adresse e-mail"
              trailing={
                <StatusDot tone={user.emailVerified ? "success" : "warning"}>
                  {user.emailVerified ? "Vérifiée" : "Non vérifiée"}
                </StatusDot>
              }
            />
          </GroupedSection>

          <GroupedSection separatorInset={48} title="Apparence">
            {appearanceOptions.map(({ icon: AppearanceIcon, value }) => (
              <GroupedRow
                icon={<AppearanceIcon color={colors.mutedColor} size={20} strokeWidth={1.8} />}
                isSelected={value === preference}
                key={value}
                label={appearanceLabels[value]}
                onPress={() => setPreference(value)}
              />
            ))}
          </GroupedSection>

          <GroupedSection>
            <GroupedRow
              accessibilityHint="Ferme la session sur cet appareil"
              destructive
              label="Se déconnecter"
              onPress={confirmSignOut}
            />
          </GroupedSection>
          <Text textAlign="center" variant="caption">
            Basango · L’actualité qui vous rapproche
          </Text>
        </>
      )}
    </ScrollView>
  );
}
