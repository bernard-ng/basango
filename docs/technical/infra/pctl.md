# pctl

[pctl](https://github.com/leganewspro/pctl) runs the project's tasks. `pctl list` shows them and `pctl plan <task>` shows what a
task would do. It is optional: each task calls a command that works without it.

| Command | Effect |
| --- | --- |
| `pctl run quality` | Checks the version, the formatting, the lint rules and the types |
| `pctl run quality.fix` | Applies the formatting and lint fixes |
| `pctl run test` | Runs the complete [test suite](../testing.md) in containers |
| `pctl run test.fast` | Runs the tests that need no service |
| `pctl run crawler.worker` | Runs the crawler worker on this machine |
| `pctl run crawler.quality` | Runs every check of the crawler |
| `pctl run version.sync --param version=1.2.3` | Writes a [new version](github.md#releases) everywhere |
| `pctl run stack.up` | Builds and starts the [development stack](docker.md#development-stack) in the background |
| `pctl run stack.watch` | Copies source changes into the running stack |
| `pctl run stack.services` | Starts only the data services, to run the applications on the host |
| `pctl run stack.tools` | Starts Adminer and Redis Commander |
| `pctl run stack.logs` | Follows the logs |
| `pctl run stack.down` | Stops the stack and keeps its data |
| `pctl run db.migrate` | Applies the migrations to the development database |
| `pctl run --allow-destructive db.rebuild` | Replaces the development database with an empty one |
| `pctl --profile production run production.up` | Builds, migrates and starts the [production stack](docker.md#production-stack) |

## Configuration

`pctl.toml` includes the files of `.pctl/`: `tools.toml` for the required programs, `profiles.toml` and `tasks.toml`.

- A task lists the profiles that may run it. The default is `local`. The production tasks need `--profile production`, so they
  cannot be started by mistake.
- A task that deletes data is marked `destructive` and needs `--allow-destructive`.
- CI installs pctl with the `.github/actions/setup-pctl` action.
