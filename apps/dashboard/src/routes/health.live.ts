import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/health/live")({
  server: {
    handlers: {
      GET: () => Response.json({ status: "alive" }),
    },
  },
});
