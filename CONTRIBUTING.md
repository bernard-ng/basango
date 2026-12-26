# Contributing

Discuss a large change in an issue before you write it. Everyone who takes part follows the
[code of conduct](CODE_OF_CONDUCT.md). Report a vulnerability as described in the [security policy](SECURITY.md), not in an
issue.

## Set up

Install Docker, Node.js 22 or later and Bun, then start the project as described in the
[Docker guide](docs/technical/infra/docker.md). The crawler also needs Rust: see [its guide](apps/crawler/README.md).

## Make a change

1. Read the guide of the part you change, listed in the [documentation index](docs/README.md). TypeScript and React follow the
   [code style](docs/technical/web/code-style.md).
2. Add or update the [tests](docs/technical/testing.md).
3. Update the documentation in the same change, with new settings, ports, commands and rules.
4. Run the checks:

   ```bash
   pctl run quality
   pctl run test
   ```

5. Write the commit messages in the [conventional format](docs/technical/infra/github.md#commits).

Do not change the version in a pull request. The maintainer sets it when [releasing](docs/technical/infra/github.md#releases).
