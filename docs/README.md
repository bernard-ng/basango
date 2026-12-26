# Basango documentation

The documentation has two parts.

- **[Domain](#domain)** says what Basango does and why: terms, rules, limits and decisions. It names no class, route, table
  or variable. Read it to know what must be true.
- **[Technical](#technical)** says how it is built and operated: code structure, contracts, configuration, deployment. Read
  it before changing the code.

Each bounded context has a folder in both, and the pages link to each other.

## Domain

| Context | Pages |
| --- | --- |
| Vocabulary | [Domain model](domain/domain-model.md) |
| Content | [Sources, articles, categories, and what readers do with them](domain/content/README.md) |
| Identity | [Accounts, roles, sessions](domain/identity/README.md) |
| Ingestion | [Agents, runs, signals](domain/ingestion/README.md) |

## Technical

### By context

| Context | Pages |
| --- | --- |
| Content | [Guide](technical/content/README.md), [article search](technical/content/search.md) |
| Identity | [Guide](technical/identity/README.md), [password reset](technical/identity/password-reset.md) |
| Ingestion | [Guide](technical/ingestion/README.md), [crawler](../apps/crawler/README.md) |

### Across contexts

| Subject | Pages |
| --- | --- |
| The whole project | [Architecture](technical/architecture.md), [testing](technical/testing.md), [third-party notices](technical/third-party-notices.md) |
| API | [REST, tRPC and MCP](technical/api/README.md) |
| Web and mobile | [Workspace](technical/web/README.md), [code style](technical/web/code-style.md), [forms](technical/web/forms.md), [dashboard](technical/web/dashboard.md), [mobile](technical/web/mobile.md) |
| Delivery | [Containers](technical/infra/docker.md), [deployment](technical/infra/deployment.md), [environment](technical/infra/environment.md), [GitHub CI and releases](technical/infra/github.md), [pctl](technical/infra/pctl.md) |

## Placement

- A rule, a limit, a term or a product decision goes in `docs/domain/<context>/`. If a sentence needs a class, a route, a
  table or a variable, it is technical.
- The code that applies the rule goes in `docs/technical/<context>/`. It links to the rule instead of repeating it.
- Practice that no context owns goes in `docs/technical/`, under `api`, `web` or `infra` when only one of them follows it.
- Write what is true now and the decisions behind it. How the code got there belongs in git history.
- Keep Markdown beside code only when it is agent tooling or ships with an independent module, as the crawler guide does.

Update both parts in the same change as the behavior they describe.
