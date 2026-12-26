# Deployment

`compose.production.yaml` runs the whole application on one server: the API, the dashboard, PostgreSQL, Meilisearch, the
migrations and the scheduled maintenance. The server needs Docker, Git and Nginx.

```bash
git clone https://github.com/bernard-ng/basango.git /var/www/html/basango.ngandu.dev
cd /var/www/html/basango.ngandu.dev
docker compose --file compose.production.yaml up --detach
```

The same last command deploys a new version after `git pull`. The deployment workflow runs both after each push to `main`.
See [the production stack](docker.md#production-stack) for its secrets, data and commands.

The API listens on `127.0.0.1:3080` and the dashboard on `127.0.0.1:3001`; Nginx is the only public entrypoint.

## Nginx

Install the committed HTTP configuration and enable it:

```bash
sudo cp deploy/nginx/basango.ngandu.dev.conf /etc/nginx/sites-available/basango.ngandu.dev.conf
sudo ln -s /etc/nginx/sites-available/basango.ngandu.dev.conf /etc/nginx/sites-enabled/basango.ngandu.dev.conf
sudo nginx -t
sudo nginx -s reload
```

Ensure the DNS records for `dashboard.basango.ngandu.dev` and `api.basango.ngandu.dev` point to the
server before requesting certificates. When both HTTP hosts resolve correctly, Certbot can add TLS:

```bash
sudo certbot --nginx \
  -d dashboard.basango.ngandu.dev \
  -d api.basango.ngandu.dev
```

Certbot writes the certificates into the installed file. After copying a new version of the configuration, run the same
Certbot command again to put them back.

The API configuration disables proxy buffering for `/operations/ingestion/stream` and `/mcp`, so that server-sent events
arrive immediately. Both hosts replace `X-Forwarded-For` with the address of the client: the API trusts this header to
limit sign-in attempts. If another proxy, such as a CDN, stands in front of Nginx, configure `ngx_http_realip_module` for it.

The `/ingest/*` routes remain publicly reachable through Nginx for the Rust crawler. They are
protected by the crawler token at the API boundary, rather than by an IP allowlist, so Raspberry
Pi agents can connect from changing networks. On every crawler host, configure:

```dotenv
BASANGO_API_CRAWLER_ENDPOINT=https://api.basango.ngandu.dev
BASANGO_API_CRAWLER_TOKEN=replace-with-the-same-secret-as-the-api
```

The endpoint is the API origin without `/ingest`; the crawler appends `/ingest/articles` and the
other ingestion paths itself. Read the token of the API with:

```bash
docker compose --file compose.production.yaml exec api basango-entrypoint printenv BASANGO_API_CRAWLER_TOKEN
```

Keep it secret. Before Certbot enables HTTPS, use
`http://api.basango.ngandu.dev` only for an initial connectivity check, then switch the crawler to
the HTTPS endpoint.

The `/mcp` route is also publicly reachable through Nginx and requires its own read-only Bearer
credential, `BASANGO_MCP_TOKEN`. Read it with the same command and use it as the Bearer token of the MCP client.

## Moving an existing database

The stack starts with an empty database in its own volume. It ignores `BASANGO_DATABASE_URL`. To bring the articles, users
and sources of another PostgreSQL server, stop the applications that write to it, then dump it:

```bash
pg_dump --no-owner --no-acl --dbname "postgresql://..." > basango.sql
```

Restore the dump before the first complete start, so that the migrations continue from it:

```bash
docker compose --file compose.production.yaml up --detach --wait postgres
```

```bash
docker compose --file compose.production.yaml exec --no-TTY postgres \
  psql --username basango --dbname basango --set ON_ERROR_STOP=1 < basango.sql
```

```bash
docker compose --file compose.production.yaml up --detach --wait
```

```bash
docker compose --file compose.production.yaml exec --workdir /workspace/packages/db api basango-entrypoint bun run sync:search rebuild
```

## Releases

The API, the dashboard, the mobile application, the crawler and the packages share one version. Write a new one everywhere:

```bash
pctl run version.sync --param version=1.2.3
```

Commit the result, then push a tag with the same number. The `Release` workflow fails if the tag and the files differ, and
publishes the crawler binaries.

`pctl run version.check` fails when a file has another version. It is part of `pctl run quality` and of the quality
workflow. `version.mjs` lists the files. The code reads the version from `APP_VERSION` in `@basango/domain/constants`.
