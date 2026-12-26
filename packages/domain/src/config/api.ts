import z from "zod";

import { APP_VERSION } from "../constants";

export const ApiConfigurationSchema = z.object({
  cors: z.object({
    allowedHeaders: z.array(z.string()).default([]),
    allowMethods: z.array(z.string()).default([]),
    exposeHeaders: z.array(z.string()).default([]),
    maxAge: z.number().int().min(0).optional(),
    origin: z
      .array(z.string())
      .optional()
      .default([
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "https://dashboard.basango.ngandu.dev",
      ]),
  }),
  security: z.object({
    ingestionToken: z.string(),
    mcpToken: z.string().min(32),
  }),
  server: z.object({
    host: z.string().default("localhost"),
    port: z.number().int().min(1).max(65535).default(3080),
    version: z.string().default(APP_VERSION),
  }),
});

export type ApiConfiguration = z.infer<typeof ApiConfigurationSchema>;
