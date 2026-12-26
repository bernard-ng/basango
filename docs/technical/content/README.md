# Content

How sources, articles and reader data are stored and served. The rules are in the [domain page](../../domain/content/README.md).

- [Article search](search.md)

## Receiving an article

`POST /ingest/articles` stores an article sent by the crawler.

1. The `Idempotency-Key` header and the hash of the payload must both be the MD5 of the link.
2. `createArticle` finds or creates the source, computes the reading time and the token counts, and chooses the category.
3. One transaction inserts the article and its `article_search_outbox` entry. The unique index on the hash turns a retry into a
   read of the existing article, and the answer says whether the article was created.
4. After the commit, the API indexes the article. If that fails, the outbox entry stays and the
   [synchronization](search.md#full-replacement-and-ongoing-repair) handles it later.

Two other routes serve the crawler. `/ingest/sources/publication-bounds` returns the oldest and newest publication dates of a
source, so that a crawl knows where to continue. The source synchronization registers the configured sources and their
estimated number of articles.

## Classifying articles

`packages/db/src/services/category-classifier.ts` applies the category rules. The `clustered` column of an article says that its
category is up to date. The category queries reset it on every article when the classification rules change.

The `scheduler` service of the [production stack](../infra/docker.md#production-stack) classifies those articles again. After
each search repair it runs the command below, which handles at most 10,000 articles and starts with the newest, so a large
queue takes several turns. The limit keeps the search repair from waiting. In development, run the command until none is left:

```bash
bun run --cwd packages/db sync:categories
```

Each transaction classifies 1,000 articles, and adds to `article_search_outbox` only those whose category changes. It locks the
`category` table against writes, so it never applies outdated rules: a category change waits for the end of the batch, while
reads and new articles continue. A transaction that writes the outbox before a category must call `lockCategories` first, as
`deleteCategory` does, or it can deadlock with a batch.

The categories page of the dashboard shows how many articles wait and which labels have no category. It can also copy a prompt
that asks an AI assistant for an SQL script assigning those labels. Read the script before running it.

`bun run --cwd packages/db sync:tokens` computes the token counts of the articles that have none.

## Reader data

The queries in `packages/db/src/queries/public` serve the mobile application and MCP. Those on bookmarks, follows and comments
take the identifier of the reader from the session, never from the input, and answer "not found" for the data of someone else.
