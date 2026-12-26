import { Stack } from "expo-router";

import { fadeHeaderOptions } from "#mobile/ui/navigation/fade-header-options";
import { useStackScreenOptions } from "#mobile/ui/navigation/use-stack-screen-options";

export default function AuthLayout() {
  const screenOptions = useStackScreenOptions();

  return (
    <Stack screenOptions={{ ...screenOptions, ...fadeHeaderOptions, title: "" }}>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
