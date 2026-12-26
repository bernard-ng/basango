import { sql } from "drizzle-orm";

import type { Database } from "#db/client";
import { categories } from "#db/schema";

/**
 * Blocks every other category write and classification batch until the transaction ends. Reads, and inserts of articles
 * that reference a category, continue.
 */
export async function lockCategories(db: Pick<Database, "execute">): Promise<void> {
  await db.execute(sql`LOCK TABLE ${categories} IN SHARE ROW EXCLUSIVE MODE`);
}
