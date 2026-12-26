import { formatArticlesCount } from "#mobile/features/content/shared/format-articles-count";
import type { Bookmark } from "#mobile/features/content/types";

/** What a collection holds and who can see it, on one line. */
export function describeBookmark(bookmark: Pick<Bookmark, "articlesCount" | "isPublic">): string {
  return `${formatArticlesCount(bookmark.articlesCount)} · ${bookmark.isPublic ? "Public" : "Privé"}`;
}
