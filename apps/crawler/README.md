# Basango Crawler
## Towards a scalable and intelligent system for Congolese News curation

[![Release](https://github.com/bernard-ng/basango/actions/workflows/release.yaml/badge.svg)](https://github.com/bernard-ng/basango/actions/workflows/release.yaml)
[![Quality](https://github.com/bernard-ng/basango/actions/workflows/crawler.yaml/badge.svg)](https://github.com/bernard-ng/basango/actions/workflows/crawler.yaml)
--- 

Rust crawler for collecting Congolese news and sending articles to the Basango API. It supports direct crawls and Redis-backed queued workers.

### Develop

The crawler is a separate Rust program inside the Basango repository. It is not a Bun workspace and has no container: it
runs as a standalone binary.

```bash
cp apps/crawler/.env.example apps/crawler/.env
pctl run crawler.worker
pctl run crawler.quality
```

Without pctl, run `cargo run --release -- worker` in `apps/crawler`. The worker needs Redis and the API.

### Release

The crawler has the version of the whole project. See [releases](../../docs/technical/infra/github.md#releases).

### Install

No repository clone is required. Download the binary of the latest release for the machine, `aarch64` for a Raspberry Pi 5
and other ARM64 machines, or `x86_64` for Intel and AMD:

```bash
sudo install -d -o "$(id -un)" /opt/crawler
curl -fsSL https://github.com/bernard-ng/basango/releases/latest/download/crawler-linux-aarch64.tar.gz \
  | tar -xz -C /opt/crawler
```

Create `/opt/crawler/.env`. Every machine must have a unique `BASANGO_CRAWLER_AGENT_ID`:

```dotenv
BASANGO_CRAWLER_AGENT_ID=basango-pi-01
BASANGO_API_CRAWLER_ENDPOINT=https://api.basango.ngandu.dev
BASANGO_API_CRAWLER_TOKEN=replace-with-the-token-of-the-api
BASANGO_CRAWLER_REDIS_URL=redis://localhost:6379/0
BASANGO_CRAWLER_SQLITE_PATH=/opt/crawler/crawler.db
RUST_LOG=info
```

```bash
chmod 600 /opt/crawler/.env
```

To update, stop the worker and run the download again. To uninstall, stop it and delete `/opt/crawler`.

### Worker

```bash
cd /opt/crawler
./crawler worker
```

The worker runs in the foreground until it receives SIGINT (Ctrl+C). It then drains active work and leaves incomplete runs
open, so the next worker process can resume them. Repeated Redis connection failures make it exit without closing the
affected runs: start it again when Redis is back.

### Synchronize sources

Run source registration and archive-size estimation once after installation, or again whenever the configured source list changes:

```bash
cd /opt/crawler
./crawler source
```

Normal `crawl`, `schedule`, and `worker` runs do not synchronize or estimate sources.

### Schedule crawls (Initial)

Schedule every registered source that does not require an indexed category:

```bash
cd /opt/crawler
./crawler schedule --source-id radiookapi.net --direction=backward
./crawler schedule --source-id mediacongo.net --direction=backward
./crawler schedule --source-id beto.cd --direction=backward
./crawler schedule --source-id newscd.net --direction=backward
./crawler schedule --source-id b-onetv.cd --direction=backward
./crawler schedule --source-id bukavufm.com --direction=backward
./crawler schedule --source-id changement7.net --direction=backward
./crawler schedule --source-id congoactu.net --direction=backward
./crawler schedule --source-id congoindependant.com --direction=backward
./crawler schedule --source-id congoquotidien.com --direction=backward
./crawler schedule --source-id cumulard.cd --direction=backward
./crawler schedule --source-id environews-rdc.net --direction=backward
./crawler schedule --source-id freemediardc.info --direction=backward
./crawler schedule --source-id geopolismagazine.org --direction=backward
./crawler schedule --source-id habarirdc.net --direction=backward
./crawler schedule --source-id kilalopress.net --direction=backward
./crawler schedule --source-id laprunellerdc.cd --direction=backward
./crawler schedule --source-id lesmedias.net --direction=backward
./crawler schedule --source-id lesvolcansnews.net --direction=backward
./crawler schedule --source-id netic-news.net --direction=backward
./crawler schedule --source-id scooprdc.net --direction=backward
./crawler schedule --source-id journaldekinshasa.com --direction=backward
./crawler schedule --source-id lepotentiel.cd --direction=backward
./crawler schedule --source-id acturdc.com --direction=backward
./crawler schedule --source-id matininfos.net --direction=backward
```

The four sources with indexed categories require one job per category. Schedule them in batches:

```bash
cd /opt/crawler

for category in politique economie sante culture sport societe une; do
  ./crawler schedule --source-id 7sur7.cd --category "$category"
done

for category in actualite/politique actualite/securite actualite/economie actualite/societe sport culture femme justice santé afrique; do
  ./crawler schedule --source-id actualite.cd --category "$category"
done

for category in actu afrique android breves communication covid19 culture editions edito education environnement factcheck featured featured-2 hitech health interview justice medias nation non-classe politique portrait presidentielle security societe sondage sport spec-elect world ecofin tribune; do
  ./crawler schedule --source-id africanewsrdc.net --category "$category"
done

for category in actualites politique securite societe culture environnement economie; do
  ./crawler schedule --source-id infordc.com --category "$category"
done
```

The worker runs discovery, article parsing, and API delivery concurrently. Articles are persisted to SQLite before a delivery job is queued, so a restart can safely resume unfinished delivery.

### Direct crawl (Updates)

Use direct mode for debugging or a one-time backfill. Crawl every registered source that does not require an indexed category:

```bash
cd /opt/crawler
./crawler crawl --source-id radiookapi.net
./crawler crawl --source-id mediacongo.net
./crawler crawl --source-id beto.cd
./crawler crawl --source-id newscd.net
./crawler crawl --source-id angazainstitute.ac.cd
./crawler crawl --source-id b-onetv.cd
./crawler crawl --source-id bukavufm.com
./crawler crawl --source-id changement7.net
./crawler crawl --source-id congoactu.net
./crawler crawl --source-id congoindependant.com
./crawler crawl --source-id congoquotidien.com
./crawler crawl --source-id cumulard.cd
./crawler crawl --source-id environews-rdc.net
./crawler crawl --source-id freemediardc.info
./crawler crawl --source-id geopolismagazine.org
./crawler crawl --source-id habarirdc.net
./crawler crawl --source-id kilalopress.net
./crawler crawl --source-id laprunellerdc.cd
./crawler crawl --source-id lesmedias.net
./crawler crawl --source-id lesvolcansnews.net
./crawler crawl --source-id netic-news.net
./crawler crawl --source-id scooprdc.net
./crawler crawl --source-id journaldekinshasa.com
./crawler crawl --source-id lepotentiel.cd
./crawler crawl --source-id acturdc.com
./crawler crawl --source-id matininfos.net
```

Crawl all indexed categories in batches:

```bash
cd /opt/crawler

for category in politique economie sante culture sport societe une; do
  ./crawler crawl --source-id 7sur7.cd --category "$category"
done

for category in actualite/politique actualite/securite actualite/economie actualite/societe sport culture femme justice santé afrique; do
  ./crawler crawl --source-id actualite.cd --category "$category"
done

for category in actu afrique android breves communication covid19 culture editions edito education environnement factcheck featured featured-2 hitech health interview justice medias nation non-classe politique portrait presidentielle security societe sondage sport spec-elect world ecofin tribune; do
  ./crawler crawl --source-id africanewsrdc.net --category "$category"
done

for category in actualites politique securite societe culture environnement economie; do
  ./crawler crawl --source-id infordc.com --category "$category"
done
```

### Direct crawl cron

Create a script that runs a direct crawl for every registered source. Sources with indexed categories are crawled once per category:

```bash
tee /opt/crawler/crawl-all.sh >/dev/null <<'EOF'
#!/bin/sh
set -u

cd /opt/crawler || exit 1
result=0

for source in \
  radiookapi.net \
  mediacongo.net \
  beto.cd \
  newscd.net \
  angazainstitute.ac.cd \
  b-onetv.cd \
  bukavufm.com \
  changement7.net \
  congoactu.net \
  congoindependant.com \
  congoquotidien.com \
  cumulard.cd \
  environews-rdc.net \
  freemediardc.info \
  geopolismagazine.org \
  habarirdc.net \
  kilalopress.net \
  laprunellerdc.cd \
  lesmedias.net \
  lesvolcansnews.net \
  netic-news.net \
  scooprdc.net \
  journaldekinshasa.com \
  lepotentiel.cd \
  acturdc.com \
  matininfos.net
do
  ./crawler crawl --source-id "$source" || result=1
done

crawl_categories() {
  source=$1
  shift
  for category in "$@"; do
    ./crawler crawl --source-id "$source" --category "$category" || result=1
  done
}

crawl_categories 7sur7.cd \
  politique economie sante culture sport societe une
crawl_categories actualite.cd \
  actualite/politique actualite/securite actualite/economie actualite/societe \
  sport culture femme justice santé afrique
crawl_categories africanewsrdc.net \
  actu afrique android breves communication covid19 culture editions edito \
  education environnement factcheck featured featured-2 hitech health interview \
  justice medias nation non-classe politique portrait presidentielle security \
  societe sondage sport spec-elect world ecofin tribune
crawl_categories infordc.com \
  actualites politique securite societe culture environnement economie

exit "$result"
EOF

chmod 0750 /opt/crawler/crawl-all.sh
```

Add it to the crontab of the user (`crontab -e`) to run every day at 00:00, 06:00, 12:00, and 18:00. The lock prevents a new direct crawl from starting if the previous batch is still running:

```cron
0 0,6,12,18 * * * flock -n /opt/crawler/direct-crawl.lock /opt/crawler/crawl-all.sh
```

Cron uses the server's local timezone.

### Maintenance

Show the current agent's Redis queues, open runs, and SQLite outbox:

```bash
cd /opt/crawler
./crawler status
```

Manually retry pending article deliveries (normally the delivery queue handles these):

```bash
cd /opt/crawler
./crawler deliver --limit 100
```

Reset this agent's queues, run trackers, and SQLite database, after stopping its worker:

```bash
cd /opt/crawler
./crawler reset-agent
```

## Contributors

<a href="https://github.com/bernard-ng/basango/graphs/contributors" title="show all contributors">
  <img src="https://contrib.rocks/image?repo=bernard-ng/basango" alt="contributors"/>
</a>
