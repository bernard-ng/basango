# Basango
## Towards a scalable and intelligent system for Congolese News curation

[![quality](https://github.com/bernard-ng/basango/actions/workflows/quality.yaml/badge.svg)](https://github.com/bernard-ng/basango/actions/workflows/quality.yaml)
[![deploy](https://github.com/bernard-ng/basango/actions/workflows/deploy.yaml/badge.svg)](https://github.com/bernard-ng/basango/actions/workflows/deploy.yaml)

---

### Applications

| Scope             | Link                                      |
|-------------------|-------------------------------------------|
| API               | [README.md](./apps/api/README.md)         |
| Crawler (Rust)    | [README.md](./apps/crawler/README.md)     |
| Dashboard         | [README.md](./apps/dashboard/README.md)   |
| Mobile            | [README.md](./apps/mobile/README.md)      |

### Packages

| Scope             | Link                                          |
|-------------------|-----------------------------------------------|
| Database          | [README.md](./packages/db/README.md)          |
| Domain            | [README.md](./packages/domain/README.md)      |
| Logger            | [README.md](./packages/logger/README.md)      |
| User Interface    | [README.md](./packages/ui/README.md)          |

### Documentations

| Scope             | Link                                          |
|-------------------|-----------------------------------------------|
| Architecture      | [ARCHITECTURE.md](./docs/architecture.md)     |
| Environment       | [ENVIRONMENT.md](./docs/environment.md)       |
| Docker            | [DOCKER.md](./docs/docker.md)                 |
| Deployment        | [DEPLOYMENT.md](./docs/deployment.md)         |
| TypeScript apps   | [README.md](./docs/web/README.md)             |
| TypeScript style  | [CODE-STYLE.md](./docs/web/code-style.md)     |
| Contributing      | [CONTRIBUTING.md](./CONTRIBUTING.md)          |
| Code of Conduct   | [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)    |
| Security          | [SECURITY.md](./SECURITY.md)                  |
| License           | [LICENSE.md](./LICENSE.md)                    |

---

## Quick start

With Docker, one command starts the API, the dashboard and their services:

```bash
docker compose up --watch
```

The dashboard is on http://localhost:3001 and the API on http://localhost:3080. See [the Docker guide](./docs/docker.md)
to create the first administrator and crawl a source.

## Introduction

The **"Basango"** is a structured and scalable system of news articles sourced from major media outlets covering diverse aspects of the Democratic Republic of Congo (DRC). Designed for efficiency, this system enables the automated collection, processing, and organization of news stories spanning politics, economy, society, culture, environment, and international affairs.

This system is built to support large-scale text analysis, making it a valuable resource for researchers, journalists, policymakers, and data scientists. It facilitates tasks such as sentiment analysis, trend detection, entity recognition, and language modeling, providing deep insights into the evolving socio-political and economic landscape of the DRC.

To ensure quality and reliability, the dataset prioritizes reputable news sources while maintaining an adaptable framework for continuous expansion. However, users are encouraged to critically assess the content, as journalistic standards and perspectives may vary.

## Sources

| Source                    | Link                                |
|---------------------------|-------------------------------------|
| radiookapi.net            | https://www.radiookapi.net          |
| 7sur7.cd                  | https://7sur7.cd                    |
| mediacongo.cd             | https://www.mediacongo.net          |
| actualite.cd              | https://actualite.cd                |
| beto.cd                   | https://www.beto.cd                 |
| newscd.net                | https://newscd.net                  |
| africanewsrdc.net         | https://www.africanewsrdc.net       |
| b-onetv.cd                | https://b-onetv.cd                  |
| bukavufm.com              | https://bukavufm.com                |
| changement7.net           | https://changement7.net             |
| congoactu.net             | https://www.congoactu.net           |
| congoindependant.com      | https://www.congoindependant.com.   |
| congoquotidien.com        | https://www.congoquotidien.com      |
| cumulard.cd               | https://www.cumulard.cd             |
| environews-rdc.net        | https://environews-rdc.net          |
| freemediardc.info         | https://freemediardc.info           |
| geopolismagazine.org      | https://geopolismagazine.org        |
| habarirdc.net             | https://habarirdc.net               |
| kilalopress.net           | https://kilalopress.net             |
| laprunellerdc.cd          | https://laprunellerdc.cd            |
| lesmedias.net             | https://lesmedias.net               |
| lesvolcansnews.net        | https://lesvolcansnews.net          |
| netic-news.net            | https://www.netic-news.net          |
| scooprdc.net              | https://scooprdc.net                |
| journaldekinshasa.com     | https://www.journaldekinshasa.com   |
| lepotentiel.cd            | https://lepotentiel.cd              |
| acturdc.com               | https://acturdc.com                 |
| matininfos.net            | https://matininfos.net              |


## Acknowledgment

The compilation and curation of the "Basango" were conducted by Bernard Ngandu with the primary objective of facilitating research and analysis related to the Democratic Republic of Congo.
I do not own the content of the articles, and all rights belong to the respective publishers.

## Contributors

<a href="https://github.com/bernard-ng/basango/graphs/contributors" title="show all contributors">
  <img src="https://contrib.rocks/image?repo=bernard-ng/basango" alt="contributors"/>
</a>
