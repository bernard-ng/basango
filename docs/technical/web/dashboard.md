# Dashboard

`apps/dashboard` is a TanStack Start application for the administrators: articles, sources, categories, accounts and the
follow-up of the crawlers. The [workspace guide](README.md) and the [code style](code-style.md) apply to it.

## Structure

```text
apps/dashboard/src/
  app/       # application core: auth policy, shell, shared app components, tRPC, environment
  features/  # product contexts and capabilities, including their pages and UI
  routes/    # thin TanStack Router adapters, guards, metadata, and query preloading
```

The root route decides between the signed-in shell and the public pages. The other route modules apply the admin guard, read
the parameters, preload the queries and render a page of a feature. They own no large presentation tree and no reusable
behavior. A page never imports a route module or a generated route symbol.

## Runtime

The browser calls the API directly, at `VITE_PUBLIC_API_URL`, which the build compiles in. The dashboard server calls it too, to
check the session and preload data. In a container it uses `BASANGO_DASHBOARD_API_URL`, as explained in the
[environment guide](../infra/environment.md#local-development).

Vite compiles Tailwind CSS through its own plugin, so there is no PostCSS configuration.

## Theme and layouts

The dashboard uses a dense, neutral interface: a gray window that holds the sidebar, one rounded panel for the page,
13px text, pill and circle controls, and color kept for state. The tokens live in
`packages/ui/src/styles/globals.css`, for the light theme and the dark one. Use the tokens (`bg-card`,
`text-muted-foreground`, `success`, `warning`, `danger`, `info`, `chart-*`) and never a raw palette color in a feature.
A state is a `StatusDot` with a tone, not a colored badge.

`AppShell`, `AppSidebar`, and `AppShellContent` in `@basango/ui` draw the frame. `apps/dashboard/src/app/components`
owns its content: the navigation, the account menu, and the header. The header reads its breadcrumbs from the
`staticData` of the matched routes, and a details page names its last breadcrumb with `usePageLabel`.

`BrandMark` draws the logo, navy on the light theme and blue on the dark one. `apps/dashboard/src/assets/brand` holds the same
drawing as SVG files, with and without the name. The favicon is `icon-blue.svg`, which stays visible on any tab bar.

Compose a page from one of these layouts:

| Page | Layout |
| --- | --- |
| Figures, cards, or a list below them | `ListPage` with `PageHeader`; `MetricStrip` and `ChartCard` for figures |
| One table | `TablePage`, whose table brings its own `TableToolbar` |
| One record | `PanelPage`, with its properties in `PropertyPanel` and its sections in a `PillGroup` |
| Signed out | `AuthLayout` from the dashboard |

`PageToolbar` is the second bar of a page: views and sections on the left, `ToolbarIconButton` actions on the right.
A component deeper in the page adds its own controls to that bar with `PageActions`.

Tables sit on the page without a frame. `DataTable` takes server-side rows and the `initialState` its table store
starts from. `TableToolbar` adds the search, `views` (one state as pills), `facets` (the filter menu), the display
menu, and the actions of the selected rows (`BulkActionButton`).
