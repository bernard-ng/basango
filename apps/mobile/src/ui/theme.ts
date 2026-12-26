import { useAppearance } from "#mobile/application/appearance";

import { palette } from "./palette";

/** The colors of the current theme, for the native components and icons that take a value rather than a token. */
export function useAppColors() {
  const { resolvedScheme } = useAppearance();

  return palette[resolvedScheme];
}
