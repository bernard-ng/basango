import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { palette } from "../../apps/mobile/src/ui/palette";

const styles = readFileSync(
  resolve(import.meta.dir, "../../packages/ui/src/styles/globals.css"),
  "utf8",
);

/** The name of a color on the dashboard, for each color that the mobile app shares with it. */
const sharedColors = {
  background: "background",
  borderColor: "border",
  card: "card",
  color: "foreground",
  control: "control",
  controlActive: "secondary",
  danger: "danger-strong",
  destructive: "destructive-solid",
  field: "field",
  fieldBorder: "field-border",
  groupedBackground: "sidebar",
  info: "info",
  mutedColor: "muted-foreground",
  neutral: "ring",
  placeholder: "placeholder",
  primary: "primary",
  primaryForeground: "primary-foreground",
  success: "success",
  warning: "warning",
} as const satisfies Partial<Record<keyof typeof palette.light, string>>;

function readTheme(selector: string): Map<string, string> {
  const start = styles.indexOf(`\n${selector} {`);
  const block = styles.slice(start, styles.indexOf("\n}", start));

  return new Map(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map(([, name = "", value = ""]) => [
      name,
      value,
    ]),
  );
}

describe("mobile palette", () => {
  const lightTheme = readTheme(":root");
  const darkTheme = new Map([...lightTheme, ...readTheme(".dark")]);

  test.each([
    ["light", lightTheme],
    ["dark", darkTheme],
  ] as const)("has the %s colors of the dashboard", (scheme, theme) => {
    const expected = Object.fromEntries(
      Object.entries(sharedColors).map(([name, token]) => [name, theme.get(token)]),
    );

    expect(palette[scheme]).toMatchObject(expected);
  });
});
