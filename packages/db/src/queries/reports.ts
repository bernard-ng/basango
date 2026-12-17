import { DashboardOverview, DateRange } from "@basango/domain/models";
import { AnyColumn, SQL, count, sql } from "drizzle-orm";

import { Database } from "#db/client";
import { articles, sources, users } from "#db/schema";
import { buildDateRange, buildPreviousRange, computeDelta } from "#db/utils";

const withinRange = (column: AnyColumn, range: DateRange): SQL<unknown> =>
  sql`${column} >= ${range.start} AND ${column} < ${range.end}`;

type PeriodCounts = { current: number; previous: number; total: number };

// One pass per table: the total and both period counts come from the same scan
// instead of three separate round trips.
const countArticles = async (db: Database, ranges: Ranges): Promise<PeriodCounts> => {
  const [result] = await db
    .select({
      current: sql<number>`count(*) filter (where ${withinRange(articles.publishedAt, ranges.current)})`,
      previous: sql<number>`count(*) filter (where ${withinRange(articles.publishedAt, ranges.previous)})`,
      total: count(),
    })
    .from(articles);

  return toPeriodCounts(result);
};

const countUsers = async (db: Database, ranges: Ranges): Promise<PeriodCounts> => {
  const [result] = await db
    .select({
      current: sql<number>`count(*) filter (where ${withinRange(users.createdAt, ranges.current)})`,
      previous: sql<number>`count(*) filter (where ${withinRange(users.createdAt, ranges.previous)})`,
      total: count(),
    })
    .from(users);

  return toPeriodCounts(result);
};

// Active sources only look at the two periods, so this stays index-bounded on
// published_at rather than scanning every article.
const countSources = async (db: Database, ranges: Ranges): Promise<PeriodCounts> => {
  const [[totals], [active]] = await Promise.all([
    db.select({ total: count() }).from(sources),
    db
      .select({
        current: sql<number>`count(distinct ${articles.sourceId}) filter (where ${withinRange(articles.publishedAt, ranges.current)})`,
        previous: sql<number>`count(distinct ${articles.sourceId}) filter (where ${withinRange(articles.publishedAt, ranges.previous)})`,
      })
      .from(articles)
      .where(
        sql`${articles.publishedAt} >= ${ranges.previous.start} AND ${articles.publishedAt} < ${ranges.current.end}`,
      ),
  ]);

  return toPeriodCounts({ ...active, total: totals?.total });
};

type Ranges = { current: DateRange; previous: DateRange };

function toPeriodCounts(
  row: { current?: unknown; previous?: unknown; total?: unknown } | undefined,
): PeriodCounts {
  return {
    current: Number(row?.current ?? 0),
    previous: Number(row?.previous ?? 0),
    total: Number(row?.total ?? 0),
  };
}

export const getDashboardOverview = async (db: Database): Promise<DashboardOverview> => {
  const current = buildDateRange();
  const previous = buildPreviousRange(current);
  const ranges = { current, previous };

  const [articleCounts, userCounts, sourceCounts] = await Promise.all([
    countArticles(db, ranges),
    countUsers(db, ranges),
    countSources(db, ranges),
  ]);

  return {
    articles: {
      delta: computeDelta(articleCounts.current, articleCounts.previous),
      total: articleCounts.total,
    },
    sources: {
      delta: computeDelta(sourceCounts.current, sourceCounts.previous),
      total: sourceCounts.total,
    },
    users: {
      delta: computeDelta(userCounts.current, userCounts.previous),
      total: userCounts.total,
    },
  };
};
