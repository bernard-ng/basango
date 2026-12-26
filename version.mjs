/**
 * Keeps the project version identical everywhere it is written.
 *
 * The API, the dashboard, the mobile application, the crawler and every package share one version. It is written in each
 * `package.json`, in the workspace entries of `bun.lock`, in the Expo configuration, in the manifest and the lockfile of
 * the crawler, and in `APP_VERSION`, which the code reads.
 *
 * Run `pctl run version.sync --param version=1.2.3` to write a new version everywhere, and `pctl run version.check` to
 * fail when a file differs from the root `package.json`.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const semver = /^\d+\.\d+\.\d+$/;
const root = dirname(fileURLToPath(import.meta.url));
const reference = "package.json";

const jsonVersion = /^(\s*"version": ")([^"]+)(")/gm;
const cargoManifestVersion = /^(version = ")([^"]+)(")/gm;
const cargoLockVersion = /^(name = "basango"\nversion = ")([^"]+)(")/gm;
const sourceVersion = /^(export const APP_VERSION = ")([^"]+)(")/gm;

/** @returns {string[]} */
function workspaceManifests() {
  return ["apps", "packages"]
    .flatMap((group) =>
      readdirSync(join(root, group)).map((name) => `${group}/${name}/package.json`),
    )
    .filter((path) => existsSync(join(root, path)));
}

/**
 * `count` is the number of versions the file must contain, so that a new workspace cannot be forgotten.
 *
 * @returns {{ count: number, path: string, pattern: RegExp }[]}
 */
function targets() {
  const manifests = workspaceManifests();

  return [
    ...[reference, ...manifests].map((path) => ({ count: 1, path, pattern: jsonVersion })),
    { count: manifests.length, path: "bun.lock", pattern: jsonVersion },
    { count: 1, path: "apps/mobile/app.json", pattern: jsonVersion },
    { count: 1, path: "apps/crawler/Cargo.toml", pattern: cargoManifestVersion },
    { count: 1, path: "apps/crawler/Cargo.lock", pattern: cargoLockVersion },
    { count: 1, path: "packages/domain/src/constants.ts", pattern: sourceVersion },
  ];
}

/**
 * @param {string} path
 * @param {RegExp} pattern
 * @returns {string[]}
 */
function versionsIn(path, pattern) {
  return [...readFileSync(join(root, path), "utf8").matchAll(pattern)].map((match) => match[2]);
}

/** @returns {number} */
function check() {
  const [expected] = versionsIn(reference, jsonVersion);
  const problems = targets().flatMap(({ count, path, pattern }) => {
    const found = versionsIn(path, pattern);

    if (found.length !== count) {
      return [`${path}: ${found.length} versions found, ${count} expected`];
    }

    return found.some((version) => version !== expected)
      ? [`${path}: ${[...new Set(found)].join(", ")}`]
      : [];
  });

  if (problems.length === 0) {
    console.log(`Every file carries version ${expected}.`);

    return 0;
  }

  console.error(`These files differ from ${reference} (${expected}):\n  ${problems.join("\n  ")}`);
  console.error(
    "Run `pctl run version.sync --param version=<version>` to write one version everywhere.",
  );
  console.error("A new workspace needs a `version` in its package.json, then `bun install`.");

  return 1;
}

/**
 * @param {string} version
 * @returns {number}
 */
function sync(version) {
  for (const { path, pattern } of targets()) {
    const file = join(root, path);
    const content = readFileSync(file, "utf8");

    writeFileSync(
      file,
      content.replace(pattern, (_match, before, _found, after) => `${before}${version}${after}`),
    );
  }

  return check();
}

const argument = process.argv[2];

if (argument === "--check") {
  process.exit(check());
}

if (argument !== undefined && semver.test(argument)) {
  process.exit(sync(argument));
}

console.error("Usage: node version.mjs <major.minor.patch> | --check");
process.exit(2);
