import { defaultConfig } from "@tamagui/config/v5";
import { createTamagui } from "tamagui";

import { palette } from "./src/ui/palette";

// The system font at the sizes of the dashboard on a phone, for the parts that `Text` does not draw.
const nativeBodyFont = {
  ...defaultConfig.fonts.body,
  lineHeight: {
    ...defaultConfig.fonts.body.lineHeight,
    1: 14,
    2: 16,
    3: 18,
    4: 20,
    5: 20,
    6: 22,
    7: 24,
    8: 26,
    9: 32,
    true: 20,
  },
  size: {
    ...defaultConfig.fonts.body.size,
    1: 11,
    2: 12,
    3: 13,
    4: 13,
    5: 15,
    6: 16,
    7: 18,
    8: 20,
    9: 24,
    true: 13,
  },
} as const;

const themes = {
  dark: { ...defaultConfig.themes.dark, ...palette.dark },
  light: { ...defaultConfig.themes.light, ...palette.light },
} as const;

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  fonts: {
    ...defaultConfig.fonts,
    body: nativeBodyFont,
  },
  settings: {
    ...defaultConfig.settings,
    // With it iOS picks the colors itself, and draws the borders of the system theme when the reader chose the other one.
    fastSchemeChange: false,
    onlyAllowShorthands: false,
  },
  themes,
});

type BasangoTamaguiConfig = typeof tamaguiConfig;

declare module "tamagui" {
  interface TamaguiCustomConfig extends BasangoTamaguiConfig {}
}
