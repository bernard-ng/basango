# Ingestion

Ingestion follows the crawlers at work. The code is in the [technical guide](../../technical/ingestion/README.md), and the
crawler has [its own guide](../../../apps/crawler/README.md).

## Agents

An agent is a crawler with a permanent and unique name. It is online when it was heard in the last minute, and offline after
that. It is busy during a run and idle otherwise.

## Runs

A run prepares, runs, then completes or fails. It counts articles:

| Count | Articles |
| --- | --- |
| Discovered | Found on the source |
| Processed | Examined, whatever the result |
| Persisted | Kept by the agent |
| Skipped | Left aside without an error |
| Delivered | Received by Basango |
| Failed | Lost to an error |

Old runs do not know how many articles were processed or skipped. They show "unknown", never a guess.

An administrator can close a run by hand, as completed or failed, and delete finished runs. An agent that resets itself fails
the runs it had open.

## Signals

- An agent reports facts, not changes: each report carries the complete counts. A lost report is corrected by the next one.
- A report received twice counts once, and an old report never replaces a newer one.

## Retention

Finished runs, signals and silent agents are deleted after five days. An administrator can also erase the whole history. Neither
one deletes an article, a source, a category or anything of a reader.
