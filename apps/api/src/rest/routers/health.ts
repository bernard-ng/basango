import { db } from "@basango/db/client";
import { logger } from "@basango/logger";
import { OpenAPIHono } from "@hono/zod-openapi";

const app = new OpenAPIHono();

app.get("/live", (c) => c.json({ status: "alive" }));

app.get("/ready", async (c) => {
  try {
    await db.$client.query("select 1");
  } catch (error) {
    logger.error({ error }, "The API is not ready: PostgreSQL does not answer");

    return c.json({ status: "unavailable" }, 503);
  }

  return c.json({ status: "ready" });
});

export const healthRouter = app;
