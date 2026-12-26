# syntax=docker/dockerfile:1@sha256:ecfaec9ed6d810b56388c508f4121597bfbba70d41a6dfeee4d8cad5f295fc32

# The root test suite covers every workspace, so this image installs all of them.

FROM oven/bun:1.4.2@sha256:9114c058aeae42162ee16dd5084b95fe9473970bb6bcb5b232ab1630f0546895

RUN install -d -o bun -g bun /workspace

USER bun
WORKDIR /workspace

COPY --chown=bun:bun package.json bun.lock bunfig.toml ./
COPY --chown=bun:bun apps/api/package.json apps/api/package.json
COPY --chown=bun:bun apps/dashboard/package.json apps/dashboard/package.json
COPY --chown=bun:bun apps/mobile/package.json apps/mobile/package.json
COPY --chown=bun:bun packages/db/package.json packages/db/package.json
COPY --chown=bun:bun packages/domain/package.json packages/domain/package.json
COPY --chown=bun:bun packages/logger/package.json packages/logger/package.json
COPY --chown=bun:bun packages/search/package.json packages/search/package.json
COPY --chown=bun:bun packages/tsconfig/package.json packages/tsconfig/package.json
COPY --chown=bun:bun packages/ui/package.json packages/ui/package.json

RUN --mount=type=cache,id=basango-bun,target=/home/bun/.bun/install/cache,uid=1000,gid=1000,sharing=locked \
    bun install --frozen-lockfile --ignore-scripts

COPY --chown=bun:bun . .

RUN touch .env

ENV NODE_ENV=test

CMD ["bun", "run", "test"]
