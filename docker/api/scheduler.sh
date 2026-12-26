#!/bin/sh
# Runs the recurring maintenance of the API: the search repair and the category classification every minute, the
# ingestion cleanup once a day.
#
# A failed task is reported and tried again at its next turn: PostgreSQL keeps the pending work of all of them. One turn
# classifies a limited number of articles, so a category change never holds back the search repair for long.
set -u

searchInterval="${BASANGO_SEARCH_SYNC_INTERVAL:-60}"
cleanupInterval="${BASANGO_INGESTION_CLEANUP_INTERVAL:-86400}"
lastCleanup=0

trap 'exit 0' INT TERM

cd /workspace/packages/db || exit 1

while true; do
    bun run sync:search drain || echo "The search synchronization failed" >&2
    bun run sync:categories || echo "The category classification failed" >&2

    now="$(date +%s)"

    if [ "$((now - lastCleanup))" -ge "$cleanupInterval" ]; then
        if bun run cleanup:ingestion; then
            lastCleanup="$now"
        else
            echo "The ingestion cleanup failed" >&2
        fi
    fi

    # Waiting on a background sleep lets the trap stop the container at once.
    sleep "$searchInterval" &
    wait $!
done
