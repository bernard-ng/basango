const numberFormat = new Intl.NumberFormat("fr-FR");

export function formatArticlesCount(count: number): string {
  return `${numberFormat.format(count)} ${count > 1 ? "articles" : "article"}`;
}
