import { logger } from "@basango/logger";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";

import type { Database } from "#db/client";
import { lockCategories } from "#db/queries/category-lock";
import { markArticleSearchDirty } from "#db/queries/search-documents";
import { articles, categories } from "#db/schema";
import { DEFAULT_CATEGORY } from "#domain/constants";
import { Categories } from "#domain/models";

type CategoryRow = typeof categories.$inferSelect;
type ArticleCategories = Pick<typeof articles.$inferSelect, "categories" | "id">;
type ClassifierCategory = Pick<CategoryRow, "candidates" | "id" | "name" | "slug" | "weight">;

type ClassifierDatabase = Pick<Database, "insert" | "query">;

type CategoryScore = {
  category: ClassifierCategory;
  matches: number;
  score: number;
};

// One run stays short, because the scheduler repairs the search index between two runs.
const RUN_LIMIT = 10_000;
const BATCH_SIZE = 1_000;
const FALLBACK_CATEGORY = Categories.find((category) => category.slug === DEFAULT_CATEGORY)!;

export class CategoryClassifier {
  constructor(private readonly db: Database) {}

  async classifyPendingArticles(limit: number = RUN_LIMIT) {
    const pending = await this.db
      .select({ id: articles.id })
      .from(articles)
      .where(eq(articles.clustered, false))
      .orderBy(desc(articles.publishedAt), desc(articles.id))
      .limit(limit);

    let changed = 0;
    let processed = 0;

    for (let offset = 0; offset < pending.length; offset += BATCH_SIZE) {
      const articleIds = pending.slice(offset, offset + BATCH_SIZE).map((article) => article.id);
      const batch = await this.classifyBatch(articleIds);

      changed += batch.changed;
      processed += batch.processed;
    }

    logger.info({ changed, processed }, "Category classification run completed");

    return { changed, processed };
  }

  private async classifyBatch(articleIds: readonly string[]) {
    return this.db.transaction(async (tx) => {
      // A category change queues every article again. Without this lock, a change committed during the batch would be
      // lost: the batch would mark articles as classified with the previous categories.
      await lockCategories(tx);

      const configured = await getClassificationCategories(tx);
      const pending = await tx
        .select({
          categories: articles.categories,
          categoryId: articles.categoryId,
          id: articles.id,
        })
        .from(articles)
        .where(and(inArray(articles.id, [...articleIds]), eq(articles.clustered, false)));

      if (pending.length === 0) {
        return { changed: 0, processed: 0 };
      }

      const classified = pending.map((article) => ({
        categoryId: classifyCategory(article, configured).category.id,
        id: article.id,
        previousCategoryId: article.categoryId,
      }));

      await tx.execute(sql`
        UPDATE ${articles}
        SET category_id = classified.category_id, clustered = true, updated_at = now()
        FROM UNNEST(
          ${sql.param(classified.map((article) => article.id))}::uuid[],
          ${sql.param(classified.map((article) => article.categoryId))}::uuid[]
        ) AS classified(article_id, category_id)
        WHERE ${articles.id} = classified.article_id
      `);

      // The search document only depends on the assigned category, so an article that keeps it needs no indexing.
      const changedIds = classified
        .filter((article) => article.categoryId !== article.previousCategoryId)
        .map((article) => article.id);

      await markArticleSearchDirty(tx, changedIds);

      return { changed: changedIds.length, processed: classified.length };
    });
  }
}

export async function classifyArticleCategory(
  db: Database,
  article: ArticleCategories,
): Promise<CategoryRow> {
  const configured = await getClassificationCategories(db);
  const best = classifyCategory(article, configured);
  const category = configured.find((item) => item.slug === best.category.slug);

  if (!category) {
    throw new Error("No category is available for article classification");
  }

  return category;
}

export function classifyCategory(
  article: ArticleCategories,
  configured: readonly ClassifierCategory[] = Categories,
): CategoryScore {
  const fallback =
    configured.find((category) => category.slug === DEFAULT_CATEGORY) ??
    [...configured].sort((left, right) => left.weight - right.weight)[0] ??
    FALLBACK_CATEGORY;
  const categoryOrder = new Map(configured.map((category, index) => [category.slug, index]));
  const candidateMap = buildCandidateMap(configured);
  const rawCategories = article.categories ?? [];
  const normalizedCategories = Array.from(
    new Set(
      rawCategories
        .map((value) => normalizeCategory(value))
        .filter((value): value is string => Boolean(value)),
    ),
  );

  const scores = new Map<string, CategoryScore>();

  for (const normalized of normalizedCategories) {
    const categories = candidateMap.get(normalized);
    if (!categories) continue;

    for (const category of categories) {
      const current =
        scores.get(category.slug) ??
        ({
          category,
          matches: 0,
          score: 0,
        } satisfies CategoryScore);

      current.matches += 1;
      current.score += category.weight;
      scores.set(category.slug, current);
    }
  }

  if (scores.size === 0) {
    return { category: fallback, matches: 0, score: 0 };
  }

  const [first, ...rest] = Array.from(scores.values());

  const best = rest.reduce<CategoryScore>((winner, candidate) => {
    if (candidate.score !== winner.score) {
      return candidate.score > winner.score ? candidate : winner;
    }

    if (candidate.category.weight !== winner.category.weight) {
      return candidate.category.weight > winner.category.weight ? candidate : winner;
    }

    if (candidate.matches !== winner.matches) {
      return candidate.matches > winner.matches ? candidate : winner;
    }

    const winnerOrder = categoryOrder.get(winner.category.slug) ?? Number.MAX_SAFE_INTEGER;
    const candidateOrder = categoryOrder.get(candidate.category.slug) ?? Number.MAX_SAFE_INTEGER;

    return candidateOrder < winnerOrder ? candidate : winner;
  }, first ?? { category: fallback, matches: 0, score: 0 });

  return best;
}

async function getClassificationCategories(db: ClassifierDatabase): Promise<CategoryRow[]> {
  let configured = await db.query.categories.findMany({
    orderBy: [desc(categories.weight), asc(categories.name)],
  });

  if (configured.length > 0) {
    return configured;
  }

  const payload = Categories.map(
    (category) =>
      ({
        candidates: category.candidates,
        description: category.description ?? null,
        embeddings: null,
        id: category.id,
        name: category.name,
        slug: category.slug,
        weight: category.weight,
      }) satisfies typeof categories.$inferInsert,
  );

  await db.insert(categories).values(payload).onConflictDoNothing();
  configured = await db.query.categories.findMany({
    orderBy: [desc(categories.weight), asc(categories.name)],
  });

  return configured;
}

function buildCandidateMap(
  configured: readonly ClassifierCategory[],
): Map<string, ClassifierCategory[]> {
  const map = new Map<string, ClassifierCategory[]>();

  for (const category of configured) {
    for (const candidate of category.candidates) {
      const normalized = normalizeCategory(candidate);
      if (!normalized) continue;

      const existing = map.get(normalized) ?? [];
      if (!existing.some((item) => item.slug === category.slug)) {
        existing.push(category);
      }
      map.set(normalized, existing);
    }
  }

  return map;
}

export function normalizeCategory(value?: string | null): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const normalized = trimmed
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");

  return normalized.length > 0 ? normalized : null;
}
