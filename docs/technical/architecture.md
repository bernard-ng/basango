# Architecture

## Applications

- `apps/api`: Hono server with [REST, tRPC and MCP](api/README.md) endpoints. It is the only process that writes to PostgreSQL,
  apart from the maintenance commands.
- `apps/dashboard`: TanStack Start application for the administrators. See its [guide](web/dashboard.md).
- `apps/mobile`: Expo and React Native reader. See its [guide](web/mobile.md).
- `apps/crawler`: Rust program that collects the articles. It is not a Bun workspace and is not part of the containers: it is
  released and run on its own schedule and machines. See its [guide](../../apps/crawler/README.md).

Applications own delivery: routes, screens, navigation, configuration. Packages own what several applications share.

## Packages

- `@basango/domain`: API schemas and models, the ingestion signal protocol, configuration.
- `@basango/db`: Drizzle schema, migrations, queries and maintenance commands.
- `@basango/search`: search and indexing interfaces, with their Meilisearch implementation.
- `@basango/logger`: structured logging.
- `@basango/ui`: React components for the web.
- `@basango/tsconfig`: TypeScript configuration.

The [workspace guide](web/README.md#dependency-direction) gives the allowed dependencies between them.

## Data flow

```text
crawler ──── POST /ingest/* ────► API ──► PostgreSQL ──► search outbox ──► Meilisearch
dashboard ── tRPC, admin role ──► API ──► PostgreSQL, Meilisearch
    ▲                              │
    └── server-sent invalidations ─┘
mobile ───── tRPC, session ─────► API ──► PostgreSQL, Meilisearch
AI client ── POST /mcp, token ──► API ──► PostgreSQL, Meilisearch
```

- PostgreSQL holds the reference data. The search index is derived from it and can be [rebuilt](content/search.md).
- Redis belongs to the crawler. The API and the dashboard do not use it.
- The crawler keeps its articles in SQLite until the API has received them, so neither side has to be available all the time.

By context: [content](content/README.md), [identity](identity/README.md), [ingestion](ingestion/README.md).
