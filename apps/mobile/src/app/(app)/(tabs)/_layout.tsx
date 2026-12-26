import { NativeTabs } from "expo-router/unstable-native-tabs";

import { useAppColors } from "#mobile/ui/theme";

export default function TabLayout() {
  const colors = useAppColors();

  return (
    <NativeTabs minimizeBehavior="onScrollDown" tintColor={colors.link}>
      <NativeTabs.Trigger name="articles">
        <NativeTabs.Trigger.Icon
          md="newspaper"
          sf={{ default: "newspaper", selected: "newspaper.fill" }}
        />
        <NativeTabs.Trigger.Label>Actualités</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="sources">
        <NativeTabs.Trigger.Icon md="rss_feed" sf="antenna.radiowaves.left.and.right" />
        <NativeTabs.Trigger.Label>Sources</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="bookmarks">
        <NativeTabs.Trigger.Icon
          md="bookmark"
          sf={{ default: "bookmark", selected: "bookmark.fill" }}
        />
        <NativeTabs.Trigger.Label>Signets</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="account">
        <NativeTabs.Trigger.Icon md="person" sf={{ default: "person", selected: "person.fill" }} />
        <NativeTabs.Trigger.Label>Profil</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
