#!/bin/sh
# Adds the generated secrets of the production stack to the environment, then runs the command.
set -eu

secrets=/var/lib/basango/secrets

# PostgreSQL and Meilisearch belong to the stack, so only their generated credentials are valid.
if [ -s "$secrets/POSTGRES_PASSWORD" ]; then
    BASANGO_DATABASE_URL="postgresql://basango:$(cat "$secrets/POSTGRES_PASSWORD")@postgres:5432/basango"
    BASANGO_MEILISEARCH_API_KEY="$(cat "$secrets/BASANGO_MEILISEARCH_API_KEY")"
    export BASANGO_DATABASE_URL BASANGO_MEILISEARCH_API_KEY
fi

# These are shared with the crawlers, the MCP clients and the signed-in users, so a configured value wins.
for name in BASANGO_API_CRAWLER_TOKEN BASANGO_MCP_TOKEN BETTER_AUTH_SECRET; do
    if [ -z "$(printenv "$name" || true)" ] && [ -s "$secrets/$name" ]; then
        export "$name=$(cat "$secrets/$name")"
    fi
done

exec "$@"
