import { Stack } from "expo-router";

import { useStackScreenOptions } from "#mobile/ui/navigation/use-stack-screen-options";
import { useAppColors } from "#mobile/ui/theme";

export default function AccountLayout() {
  const colors = useAppColors();
  const screenOptions = useStackScreenOptions(colors.groupedBackground);

  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="index">
        <Stack.Title large>Profil</Stack.Title>
      </Stack.Screen>
    </Stack>
  );
}
