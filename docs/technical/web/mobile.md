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
- `tamagui.config.ts` owns the theme tokens and the light and dark palettes.

A screen route module defines no component: it re-exports a screen owned by a feature or by the application, so that state,
queries and presentation stay outside the routing tree. The `_layout.tsx` modules are the exception and compose their navigator
in place.

## Logo

`LogoMark` in `src/ui` draws the logo inside the application. The launcher icons and the splash image are in `assets/images`, and
iOS uses `assets/expo.icon`. The native projects copy them, so run `bunx expo prebuild` after changing one.

See [identity](../identity/README.md) for the session and the password reset link.
