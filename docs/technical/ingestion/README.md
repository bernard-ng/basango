# Ingestion

How the API follows the crawlers. The rules are in the [domain page](../../domain/ingestion/README.md). The crawler itself has
[its own guide](../../../apps/crawler/README.md).

## Signals

The crawler posts signals to `/ingest/signals`. `@basango/domain` owns their schema, `ingestionSignalSchema`:

| Signal | Effect |
| --- | --- |
| `agent.heartbeat` | Updates when the agent was last seen |
| `agent.reset` | Frees the agent and fails its open runs |
| `run.preparing`, `run.started` | Opens the run and marks the agent as busy |
| `run.progress` | Replaces the counts of the run |
| `run.completed`, `run.failed` | Closes the run with its last counts and its duration |

`applyIngestionSignal` applies a signal in one transaction. It inserts the signal in `ingestion_activity`, whose key is the
identifier of the signal, so a retry stops there. It then updates `ingestion_agent` and `ingestion_run`, only if the signal is
not older than what they hold.

## Realtime

The stream at `/operations/ingestion/stream` tells the dashboard which data changed: `agents`, `runs`, `summary` or
`throughput`. It carries no data. The dashboard then refetches the matching tRPC queries.

- The API groups the changes of 250 milliseconds and sends a heartbeat every 15 seconds.
- When the stream drops, the ingestion page keeps its last data and says that it is disconnected. It refreshes everything when
  the stream comes back. It does not poll.
- The pages of one agent and of one active run do not use the stream. They poll every few seconds.
- The listeners live in the memory of the API process, so the stream supports one API instance.

## Cleanup

`bun run ingestion:cleanup` deletes the expired data, in batches of 5,000 rows. `--retention-days` changes the five days. The
`scheduler` service of the [production stack](../infra/docker.md#production-stack) runs it every day.
