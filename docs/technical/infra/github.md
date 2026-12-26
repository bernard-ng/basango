# GitHub CI and releases

| Workflow | Starts on | Does |
| --- | --- | --- |
| `quality.yaml` | Every push and pull request | Checks the version, the lint rules and the types |
| `docker.yaml` | Pull requests, pushes to `main` | Runs the complete test suite and builds the production images |
| `crawler.yaml` | The same, when `apps/crawler` changes | Checks, lints and tests the crawler |
| `deploy.yaml` | Pushes to `main` | Runs the quality workflow, then [deploys](deployment.md) over SSH |
| `release.yaml` | Version tags | Publishes the crawler binaries |

The deployment waits for the quality workflow only, not for the Docker or crawler ones. It needs the secrets `SSH_HOST`,
`SSH_USER`, `SSH_KEY` and `SSH_PORT`, and `DEVY_TOKEN` and `DEVY_CHAT_ID` for the Telegram message.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org). Husky checks the message with Commitlint and
runs the type and lint checks before each commit. `bunx cz` helps to write the message.

## Releases

The API, the dashboard, the mobile application, the crawler and the packages share one version. Write a new one everywhere:

```bash
pctl run version.sync --param version=1.2.3
```

Commit the result, then push a tag with the same number. The `Release` workflow fails if the tag and the files differ, and
publishes the crawler binaries.

`pctl run version.check` fails when a file has another version. It is part of `pctl run quality` and of the quality
workflow. `version.mjs` lists the files. The code reads the version from `APP_VERSION` in `@basango/domain/constants`.
