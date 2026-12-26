# Testing

| Suite | Proves | Needs | Command |
| --- | --- | --- | --- |
| Fast tests | Behavior of the TypeScript code | Nothing | `pctl run test.fast` |
| Complete tests | The same, and the integration with PostgreSQL and Meilisearch | Docker | `pctl run test` |
| Crawler tests | Behavior of the Rust code | Rust | `pctl run crawler.test` |

Use the lowest level that proves the behavior. Use a real service when the test is about the integration with it.

## Placement

TypeScript tests are in `tests/`, in the folder of their workspace and under the path of the file they test:
`packages/db/src/services/category-classifier.ts` is tested by `tests/db/services/category-classifier.test.ts`. They use
`bun:test`. The tests of the crawler stay in its crate.

Keep tests fast and independent. A test creates the data it needs and shares no state with another.

## Integration tests

They are skipped unless the environment names their services:

| Variable | Enables |
| --- | --- |
| `BASANGO_MEILISEARCH_INTEGRATION=true` | Tests against Meilisearch |
| `BASANGO_SEARCH_SYNC_DATABASE_URL` | Tests of the search synchronization and of the category classification, which need PostgreSQL |

`compose.test.yaml` sets both and starts disposable services. Do not point them at a database you want to keep.

Without pctl:

```bash
docker compose -f compose.test.yaml up --build --exit-code-from tests
```

## Before a commit

`pctl run quality` checks the version, the formatting, the lint rules and the types. Run `pctl run crawler.quality` too after a
change to the crawler. Build the dashboard with `bun run build` after a change to its routing, server rendering or bundling.
