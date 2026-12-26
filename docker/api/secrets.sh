#!/bin/sh
# Creates the secrets of the production stack at its first start. Existing ones are never replaced.
set -eu
umask 022

cd /var/lib/basango/secrets

for name in \
    BASANGO_API_CRAWLER_TOKEN \
    BASANGO_MCP_TOKEN \
    BASANGO_MEILISEARCH_API_KEY \
    BETTER_AUTH_SECRET \
    POSTGRES_PASSWORD
do
    if [ ! -s "$name" ]; then
        od -An -N32 -tx1 /dev/urandom | tr -d ' \n' > "$name.new"
        mv "$name.new" "$name"
        echo "Created $name"
    fi
done
