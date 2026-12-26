import type { Href } from "expo-router";
import { Link } from "expo-router";
import type { ReactNode } from "react";
import { ScrollView } from "react-native";
import { YStack } from "tamagui";

import { LogoMark } from "#mobile/ui/components/logo-mark";
import { KeyboardScreen } from "#mobile/ui/components/screen";
import { Text } from "#mobile/ui/components/text";
import { screenGutter } from "#mobile/ui/layout";

/** On a tablet the fields stay as narrow as on the dashboard. */
const columnWidth = 420;

type AuthScreenProps = {
  children: ReactNode;
  description: string;
  footer?: ReactNode;
  title: string;
};

/** The page of every form of a reader who is signed out: the mark, what it asks, its fields, and where else to go. */
export function AuthScreen({ children, description, footer, title }: AuthScreenProps) {
  return (
    <KeyboardScreen hasNativeHeader>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          flexGrow: 1,
          paddingBottom: 24,
          paddingHorizontal: screenGutter + 4,
          paddingTop: 12,
        }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
      >
        <YStack flex={1} gap={28} maxWidth={columnWidth} width="100%">
          <YStack alignItems="center" gap={16}>
            <LogoMark size="small" />
            <YStack gap={6}>
              <Text textAlign="center" variant="display">
                {title}
              </Text>
              <Text color="$mutedColor" textAlign="center">
                {description}
              </Text>
            </YStack>
          </YStack>
          <YStack gap={16}>{children}</YStack>
          {footer ? <YStack gap={16}>{footer}</YStack> : null}
        </YStack>
      </ScrollView>
    </KeyboardScreen>
  );
}

type AuthScreenLinkProps = {
  align?: "center" | "right";
  href: Href;
  label: string;
  question?: string;
};

export function AuthScreenLink({ align = "center", href, label, question }: AuthScreenLinkProps) {
  return (
    <Link asChild href={href}>
      <Text
        accessibilityRole="link"
        color="$mutedColor"
        hitSlop={12}
        pressStyle={{ opacity: 0.5 }}
        textAlign={align}
        variant="label"
      >
        {question ? `${question} ` : null}
        <Text color="$link" variant="label">
          {label}
        </Text>
      </Text>
    </Link>
  );
}
