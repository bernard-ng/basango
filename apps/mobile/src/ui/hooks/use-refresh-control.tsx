import { useState } from "react";
import { RefreshControl } from "react-native";

import { useAppColors } from "#mobile/ui/theme";

/** Pull to refresh. The spinner follows the gesture only, not the refreshes that run in the background. */
export function useRefreshControl(refresh: () => Promise<unknown>) {
  const colors = useAppColors();
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function handleRefresh() {
    setIsRefreshing(true);

    try {
      await refresh();
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <RefreshControl
      colors={[colors.primary]}
      onRefresh={() => void handleRefresh()}
      progressBackgroundColor={colors.card}
      refreshing={isRefreshing}
      tintColor={colors.mutedColor}
    />
  );
}
