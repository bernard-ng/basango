# API

`apps/api` is a Hono server. It has one entry for each kind of client.

| Path | Client | Protection |
| --- | --- | --- |
| `/ingest/*` | Crawler | `BASANGO_API_CRAWLER_TOKEN`, raw in the `Authorization` header |
| `/trpc/*` | Dashboard and mobile | Better Auth session, with the `admin` role outside the `public` router |
| `/operations/ingestion/stream` | Dashboard | Better Auth session with the `admin` role |
| `/mcp` | AI client | `BASANGO_MCP_TOKEN`, as a Bearer token |
| `/api/auth/*` | Dashboard and mobile | Better Auth |
| `/health/live`, `/health/ready` | Containers | None. See [health endpoints](../infra/docker.md#health-endpoints) |

## Structure

```text
apps/api/src/
  commands/   # operator commands
  mcp/        # MCP server, its authentication and its tools
  rest/       # REST routers and middlewares
  services/   # ingestion signals and throughput
  trpc/       # tRPC context, procedures and routers
```

Schemas come from `@basango/domain`, queries from `@basango/db`. A handler checks the input, calls a query and returns its
result. It holds no projection or persistence logic.

## tRPC

`trpc/init.ts` defines two procedures. `protectedProcedure` needs a session and `adminProcedure` also needs the `admin` role.
There is no anonymous procedure. The routers under `trpc/routers/public` serve readers and use the first one. All the others
use the second one.

Clients import the router type from `@basango/api/trpc/routers/_app`, the only export of the application.

## MCP

`POST /mcp` serves stateless Streamable HTTP. The tools are `list_articles`, `search_articles`, `get_article`, `list_sources`,
`get_source` and `list_categories`. They call the same queries as the mobile application and only read.

Date filters take absolute ISO-8601 instants. A client interprets "yesterday" in the `Africa/Lubumbashi` time zone before it
calls a tool.

## Configuration

The settings come from the [environment](../infra/environment.md). The allowed origins are the defaults in
`packages/domain/src/config/api.ts`, used for CORS and by Better Auth. Add the origin of a new web client there.
