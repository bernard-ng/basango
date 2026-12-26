# Docker

The API, the dashboard, PostgreSQL, Meilisearch, Redis and a local mailbox run in containers. The mobile application and
[the crawler](#crawler) do not.

| File | Purpose | Data |
| --- | --- | --- |
| `compose.yaml` | Development stack | `var/volumes/` |
| `compose.test.yaml` | Complete test suite, integration tests included | None, everything is temporary |
| `compose.production.yaml` | Production stack | Named volumes |

[pctl](https://github.com/leganewspro/pctl) wraps the common commands. `pctl list` shows them all. It is optional: this guide
also gives the Compose command where the two differ.

| Command | Effect |
| --- | --- |
| `pctl run stack.up` | Builds and starts the development stack in the background |
| `pctl run stack.watch` | Copies source changes into the running stack |
| `pctl run stack.services` | Starts only the data services, to run the applications on the host |
| `pctl run stack.tools` | Starts Adminer and Redis Commander |
| `pctl run stack.logs` | Follows the logs |
| `pctl run stack.down` | Stops the stack and keeps its data |
| `pctl run quality` | Runs lint and type checks on the host |
| `pctl run test` | Runs the complete test suite in containers |
| `pctl run test.fast` | Runs the tests that need no service, on the host |
| `pctl --profile production run production.up` | Builds, migrates and starts the production stack |

The tasks are in `.pctl/tasks.toml`. The production ones need the `production` profile, so they cannot be started by
mistake.

## Development stack

```bash
docker compose up --watch
```

Compose builds the images, starts the services, applies the database migrations, then starts the applications. `--watch`
copies each source change into the containers, where Bun and Vite reload it. A change to a `package.json`, `bun.lock` or a
Dockerfile rebuilds the image.

| Service | Address |
| --- | --- |
| Dashboard | http://localhost:3001 |
| API | http://localhost:3080 |
| Mailbox (Mailpit) | http://localhost:8025 |
| Meilisearch | http://localhost:7700 |
| PostgreSQL | `localhost:5432`, database `app` |
| Redis, for the crawler | `localhost:6379` |
| Redis Commander | http://localhost:8081, `tools` profile |
| Adminer | http://localhost:8082, `tools` profile |

Start the optional tools with `pctl run stack.tools`.

The API and the dashboard use the same ports as on the host, so stop `bun run dev` first. To keep running them on the host,
start only the services they need with `pctl run stack.services`.

The containers read `.env`, `.env.dev` and `.env.local`, as described in the [environment guide](environment.md). Only the
addresses of the Compose services are overridden. The images contain no environment file.

### First administrator

An empty database has no user. Create one, then give it the `admin` role, which the dashboard requires:

```bash
curl -H 'Origin: http://localhost:3001' -H 'Content-Type: application/json' \
  -d '{"name":"Admin","email":"admin@example.com","password":"choose-a-password"}' \
  http://localhost:3080/api/auth/sign-up/email
```

```bash
docker compose exec postgres psql -U postgres -d app \
  -c "update \"user\" set role = 'admin' where email = 'admin@example.com'"
```

### Crawler

The crawler has no container. It has its own releases and runs under systemd on its own machines, so it is not part of any
Compose stack. In development it runs on the host and uses the Redis and the API of the stack:

```bash
pctl run crawler.worker
```

See the [crawler guide](../apps/crawler/README.md) for its configuration and its commands.

### Search

The API indexes the articles it receives. Build the index of an existing database once:

```bash
docker compose exec -w /workspace/packages/db api bun run sync:search rebuild
```

## Tests

```bash
pctl run test
```

Without pctl:

```bash
docker compose -f compose.test.yaml up --build --exit-code-from tests
```

It runs `bun run test` with a disposable PostgreSQL and Meilisearch. The integration tests that need them are skipped by a
plain `bun run test`.

## Production stack

`apps/api/Dockerfile.prod` and `apps/dashboard/Dockerfile.prod` build images that run as a non-root user and have a health
check. The API image also runs the migrations and the `scheduler` service, which replaces the two cron entries of the
[deployment guide](deployment.md): it repairs the search index every minute and removes expired ingestion data every day.

```bash
cp docker/production.env.example .env.docker
```

Fill in `.env.docker`, which Git ignores, then:

```bash
pctl --profile production run production.up
```

Without pctl:

```bash
docker compose -f compose.production.yaml --env-file .env.docker up --build --detach --wait
```

- The API and the dashboard listen on `127.0.0.1:3080` and `127.0.0.1:3001`, the addresses that
  `deploy/nginx/basango.ngandu.dev.conf` already forwards to. PM2 uses the same ports, so stop its processes first. No other
  service is published.
- `VITE_PUBLIC_API_URL` and `VITE_PUBLIC_URL` are compiled into the dashboard. Rebuild after changing them.
- The stack starts with an empty database in its own volume. Restore a dump of the current database before switching a
  server from PM2, then rebuild the search index.
- Pushing to `main` still deploys with PM2. The `Docker` workflow builds the images and runs the tests, and publishes
  nothing.

Back up the `postgres_data` volume. The search index can be rebuilt from it.

## Health endpoints

| Endpoint | Answers 200 when |
| --- | --- |
| API `/health/live` | the process runs |
| API `/health/ready` | PostgreSQL answers too, 503 otherwise |
| Dashboard `/health/live` | the process runs |

## Adding a workspace

Bun checks the lockfile against every workspace. Copy the `package.json` of a new workspace in each Dockerfile under
`apps/` and `docker/test/`, beside the others.
