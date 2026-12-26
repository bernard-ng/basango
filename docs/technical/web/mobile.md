# Mobile

`apps/mobile` is a native Expo application for iOS and Android: news feed, article details and comments, sources and follows,
bookmarks, and the account of the reader. The [workspace guide](README.md) and the [code style](code-style.md) apply to it.

## Local development

From the repository root, install dependencies and start the API and mobile application:

```bash
bun install
bun run dev:api
bun run --cwd apps/mobile dev
```

The committed root `.env` points the application at `http://localhost:3080`. A physical device
cannot resolve the computer's `localhost`; override `EXPO_PUBLIC_API_URL` in the root `.env.local`
with the computer's LAN address when testing on a device.

Open the project in Expo Go or a native development build. Web is deliberately not a supported
target.

## Structure

Under `apps/mobile`:

- `src/app` contains Expo Router screen re-exports and framework-owned `_layout.tsx` navigators.
- `src/application` owns authentication, runtime configuration, providers, app-level screens, and
  the typed tRPC client.
- `src/features` groups reader capabilities and their native screens.
- `src/ui` contains the application-local React Native primitives, built on Tamagui.
- `src/ui/palette.ts` owns the light and dark colors, and `tamagui.config.ts` gives them to Tamagui with the text sizes.

A screen route module defines no component: it re-exports a screen owned by a feature or by the application, so that state,
queries and presentation stay outside the routing tree. The `_layout.tsx` modules are the exception and compose their navigator
in place.

## Design

The application has the design of the [dashboard](dashboard.md) and the behavior of its platform.

From the dashboard:

- **Colors.** `palette.ts` repeats the colors of `packages/ui`, because React Native cannot read its stylesheet. A test compares
  the two, so change a shared color in both. The app adds a few of its own: `link`, the pressed colors, and the rows.
- **Surfaces.** News and articles are on `$background`. Lists of records and settings are cards on `$groupedBackground`.
- **Controls.** `Button` is a pill and `Input` a bordered field with its label above. A press changes a color and moves nothing.
- **Text sizes.** `Text` takes a role, such as `title` or `caption`, at the sizes of the dashboard: 24 for a page, 15 for a part
  of it and for the body of an article, 13 for what is read, and 12 for what describes it. The text of a field is 16.
- **Color is for state.** Avatars, icons and the selected pill are neutral. The primary color is for the main action of a screen,
  a link, a check and the current tab. A status is a `StatusDot`, where only the dot has the color.

From the platform:

- **Navigation.** Tabs, large titles, sheets, search bars, toolbars, menus and alerts are the native ones of Expo Router and React
  Native. Do not draw them again.
- **Text.** The system font, which follows the size that the reader chose, so give a control that holds text a minimum height and
  never a fixed one. The titles of the native bars keep the size of the platform.
- **Gestures.** A long press on an article shows its preview and its actions, through `ArticleLink`. A swipe removes it from a
  collection. A gesture is never the only way to an action.

A Tamagui stack that reacts to a press needs `accessible`, or VoiceOver does not find it.

## Logo

`LogoMark` in `src/ui` draws the logo inside the application. The launcher icons and the splash image are in `assets/images`, and
iOS uses `assets/expo.icon`. The native projects copy them, so run `bunx expo prebuild` after changing one.

See [identity](../identity/README.md) for the session and the password reset link.
