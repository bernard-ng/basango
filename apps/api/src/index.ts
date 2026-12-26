import { config } from "@basango/domain/config";
import { trpcServer } from "@hono/trpc-server";
import { OpenAPIHono } from "@hono/zod-openapi";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";

import { auth } from "#api/auth";
import { mcpRouter } from "#api/mcp/init";
import { routers } from "#api/rest/routers";
import { healthRouter } from "#api/rest/routers/health";
import { createTRPCContext } from "#api/trpc/init";
import { appRouter } from "#api/trpc/routers/_app";

const app = new OpenAPIHono();

// Registered before the request logger: container probes would fill the logs.
app.route("/health", healthRouter);

app.use(logger());
app.use(secureHeaders());

app.use(
  "*",
  cors({
    allowHeaders: [...config.api.cors.allowedHeaders],
    allowMethods: [...config.api.cors.allowMethods],
    credentials: true,
    exposeHeaders: [...config.api.cors.exposeHeaders],
    maxAge: config.api.cors.maxAge,
    origin: [...config.api.cors.origin],
  }),
);

app.all("/api/auth/*", (c) => auth.handler(c.req.raw));
app.all("/mcp", (c) => mcpRouter(c.req.raw));

app.use(
  "/trpc/*",
  trpcServer({
    createContext: createTRPCContext,
    router: appRouter,
  }),
);

app.route("/", routers);

export default {
  fetch: app.fetch,
  hostname: config.api.server.host,
  port: config.api.server.port,
};
