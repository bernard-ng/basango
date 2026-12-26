import { describe, expect, test } from "bun:test";

import { toParagraphs } from "../../apps/mobile/src/features/content/shared/to-paragraphs";

describe("article paragraphs", () => {
  test("keeps the blank lines as breaks and drops the Markdown", () => {
    expect(toParagraphs("## Titre\n\nUn **mot**\nsuivi.\n \n[Lien](https://example.org)")).toEqual([
      "Titre",
      "Un mot suivi.",
      "Lien",
    ]);
  });

  test("ignores empty paragraphs", () => {
    expect(toParagraphs("\n\n\n")).toEqual([]);
  });
});
