import { toPlainText } from "./to-plain-text";

/** The paragraphs of an article: the blank lines of its Markdown are the only breaks it keeps. */
export function toParagraphs(value: string): string[] {
  return value
    .split(/\n\s*\n/)
    .map(toPlainText)
    .filter(Boolean);
}
