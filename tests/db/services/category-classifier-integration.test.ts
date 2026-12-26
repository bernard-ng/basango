import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";

import { eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import type { Database } from "../../../packages/db/src/client";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "../../../packages/db/src/queries/categories";
import * as schema from "../../../packages/db/src/schema";
import { CategoryClassifier } from "../../../packages/db/src/services/category-classifier";

const databaseUrl = process.env.BASANGO_SEARCH_SYNC_DATABASE_URL;
const pool = databaseUrl ? new Pool({ connectionString: databaseUrl }) : undefined;
const database = pool
  ? (drizzle(pool, {
      casing: "snake_case",
      schema,
    }) as Database)
  : undefined;
const { articleSearchOutbox, articles, categories, sources } = schema;

const SOURCE_ID = "019c0000-0000-7000-8000-0000000000ff";
const NEWS_ID = "019c0000-0000-7000-8000-000000000001";
const SPORTS_ID = "019c0000-0000-7000-8000-000000000002";
const FIRST_ID = "019c0000-0000-7000-8000-000000000011";
const SECOND_ID = "019c0000-0000-7000-8000-000000000012";
const THIRD_ID = "019c0000-0000-7000-8000-000000000013";

describe.skipIf(!database)("CategoryClassifier integration", () => {
  beforeEach(async () => {
    const db = requiredDatabase();

    await db.delete(articleSearchOutbox);
    await db.delete(articles);
    await db.delete(categories);
    await db.delete(sources);

    await db.insert(sources).values({ id: SOURCE_ID, name: "Source", url: "https://example.com" });
    await db.insert(categories).values([
      { candidates: ["news"], id: NEWS_ID, name: "News", slug: "news", weight: 1 },
      { candidates: ["football"], id: SPORTS_ID, name: "Sports", slug: "sports", weight: 5 },
    ]);
    await seedArticle(db, FIRST_ID, ["football"], SPORTS_ID, 3);
    await seedArticle(db, SECOND_ID, ["music"], NEWS_ID, 2);
    await seedArticle(db, THIRD_ID, ["news"], NEWS_ID, 1);
  });

  afterAll(async () => {
    await pool?.end();
  });

  test("does nothing when the queue is empty", async () => {
    const db = requiredDatabase();
    const before = await db.select().from(articles).orderBy(articles.id);

    const result = await new CategoryClassifier(db).classifyPendingArticles();

    expect(result).toEqual({ changed: 0, processed: 0 });
    expect(await db.select().from(articles).orderBy(articles.id)).toEqual(before);
    expect(await queuedArticleIds(db)).toEqual([]);
  });

  test("classifies every article after a category is created", async () => {
    const db = requiredDatabase();
    const culture = await createCategory(db, {
      candidates: ["music"],
      name: "Culture",
      slug: "culture",
      weight: 5,
    });

    const result = await new CategoryClassifier(db).classifyPendingArticles();

    expect(result).toEqual({ changed: 1, processed: 3 });
    expect(await pendingCount(db)).toBe(0);
    expect(await assignments(db)).toEqual({
      [FIRST_ID]: SPORTS_ID,
      [SECOND_ID]: culture.id,
      [THIRD_ID]: NEWS_ID,
    });
    expect(await queuedArticleIds(db)).toEqual([SECOND_ID]);
  });

  test("classifies every article after the candidates of a category change", async () => {
    const db = requiredDatabase();
    await updateCategory(db, {
      candidates: ["football", "music"],
      id: SPORTS_ID,
      name: "Sports",
      slug: "sports",
      weight: 5,
    });

    await new CategoryClassifier(db).classifyPendingArticles();

    expect(await pendingCount(db)).toBe(0);
    expect(await assignments(db)).toEqual({
      [FIRST_ID]: SPORTS_ID,
      [SECOND_ID]: SPORTS_ID,
      [THIRD_ID]: NEWS_ID,
    });
    expect(await queuedArticleIds(db)).toContain(SECOND_ID);
  });

  test("assigns the articles of a deleted category to a remaining one", async () => {
    const db = requiredDatabase();
    await deleteCategory(db, SPORTS_ID);

    await new CategoryClassifier(db).classifyPendingArticles();

    expect(await pendingCount(db)).toBe(0);
    expect(await assignments(db)).toEqual({
      [FIRST_ID]: NEWS_ID,
      [SECOND_ID]: NEWS_ID,
      [THIRD_ID]: NEWS_ID,
    });
    expect(await queuedArticleIds(db)).toEqual([FIRST_ID]);
  });

  test("processes the most recent articles first and leaves the rest for the next run", async () => {
    const db = requiredDatabase();
    const classifier = new CategoryClassifier(db);
    await db.update(articles).set({ clustered: false });

    expect(await classifier.classifyPendingArticles(2)).toEqual({ changed: 0, processed: 2 });
    expect(
      await db.select({ id: articles.id }).from(articles).where(eq(articles.clustered, false)),
    ).toEqual([{ id: THIRD_ID }]);
    expect(await classifier.classifyPendingArticles(2)).toEqual({ changed: 0, processed: 1 });
    expect(await pendingCount(db)).toBe(0);
  });

  test("uses the categories of a change that commits during the run", async () => {
    const db = requiredDatabase();
    const classifier = new CategoryClassifier(db);
    await db.update(articles).set({ clustered: false });
    let run: ReturnType<typeof classifier.classifyPendingArticles> | undefined;

    await db.transaction(async (tx) => {
      await tx
        .update(categories)
        .set({ candidates: ["football", "music"] })
        .where(eq(categories.id, SPORTS_ID));

      run = classifier.classifyPendingArticles();
      await waitForBlockedClassifier(db);
      await tx.update(articles).set({ clustered: false });
    });

    await run;

    expect(await pendingCount(db)).toBe(0);
    expect((await assignments(db))[SECOND_ID]).toBe(SPORTS_ID);
  });
});

async function waitForBlockedClassifier(db: Database): Promise<void> {
  const deadline = Date.now() + 3_000;

  while (Date.now() < deadline) {
    const result = await db.execute(sql`
      SELECT 1 FROM pg_locks WHERE relation = 'category'::regclass AND NOT granted
    `);

    if (result.rows.length > 0) {
      return;
    }

    await Bun.sleep(10);
  }

  throw new Error("The classifier did not wait for the category change");
}

async function assignments(db: Database): Promise<Record<string, string | null>> {
  const rows = await db
    .select({ categoryId: articles.categoryId, id: articles.id })
    .from(articles)
    .orderBy(articles.id);

  return Object.fromEntries(rows.map((row) => [row.id, row.categoryId]));
}

async function pendingCount(db: Database): Promise<number> {
  return db.$count(articles, eq(articles.clustered, false));
}

async function queuedArticleIds(db: Database): Promise<string[]> {
  const rows = await db
    .select({ id: articleSearchOutbox.articleId })
    .from(articleSearchOutbox)
    .orderBy(articleSearchOutbox.articleId);

  return rows.map((row) => row.id);
}

function requiredDatabase(): Database {
  if (!database) {
    throw new Error("BASANGO_SEARCH_SYNC_DATABASE_URL is required");
  }

  return database;
}

async function seedArticle(
  db: Database,
  id: string,
  labels: string[],
  categoryId: string,
  day: number,
): Promise<void> {
  await db.insert(articles).values({
    body: `Body ${id}`,
    categories: labels,
    categoryId,
    clustered: true,
    hash: createHash("md5").update(id).digest("hex"),
    id,
    link: `https://example.com/${id}`,
    publishedAt: new Date(Date.UTC(2026, 8, day)),
    sentiment: "neutral",
    sourceId: SOURCE_ID,
    title: `Article ${id}`,
  });
}
