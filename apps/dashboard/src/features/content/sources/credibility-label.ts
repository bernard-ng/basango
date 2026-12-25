/** The words of a credibility value: "very_high" reads "Very high". */
export function credibilityLabel(value: string): string {
  const words = value.replaceAll("_", " ");

  return `${words.charAt(0).toUpperCase()}${words.slice(1)}`;
}
