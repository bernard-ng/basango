# Content

Content holds the articles, where they come from and what readers do with them. The terms are in the
[domain model](../domain-model.md) and the code in the [technical guide](../../technical/content/README.md).

## Sources

- Two sources cannot have the same name or the same address, whatever the case.
- A source is added by an administrator, by a crawler that registers its list, or by the first article that names it.
- Its credibility is set by an administrator: its bias, its reliability and its transparency.
- Its coverage compares the articles collected with an estimate made by the crawler. It never exceeds 100%, and it is unknown
  without an estimate.
- Deleting a source deletes its articles.

## Articles

- The link identifies an article. Sending the same article again changes nothing and is not an error.
- An article keeps the text and the labels of its source. Basango adds a category, a reading time at 200 words per minute, and
  token counts for research.
- Every article is neutral until its sentiment is analyzed. Nothing analyzes it yet.
- The rights to an article belong to its publisher.

## Categories

- A category lists its candidates and has a weight from 0 to 100.
- A new article receives its category when it arrives. Its labels are compared with the candidates without regard to accents,
  case or punctuation. Each match adds the weight of the category, and the highest total wins.
- On a tie, the heavier category wins, then the one with the most matches.
- An article without a known label goes to "divers-autres".
- Adding or deleting a category, or changing its candidates, weight or identifier, puts every article back in the queue for
  classification. In production they are classified again on their own, the newest first and a limited number every minute.
- Until its turn comes, an article keeps its category, or has none if that category was deleted.
- The last category cannot be deleted.

## Lists and search

Lists show the newest articles first. A search needs words. It covers the whole text or only the titles, sorts by relevance or
by date, and can be limited to a source, a category, a sentiment or a period.

The days of a publication chart are those of Lubumbashi (`Africa/Lubumbashi`), whoever looks at it.

## Readers

- A reader follows sources, keeps articles in bookmarks and comments on articles.
- A bookmark belongs to one reader, who cannot have two with the same name. It can be marked as public, but nobody else can see
  it yet.
- A comment has at most 512 characters. Only its author can delete it.
- A comment marked as spam is hidden from everyone. No screen marks one yet.
- Deleting an account deletes its bookmarks, follows and comments.

## AI clients

An AI client reads the same articles, sources and categories as a reader, with its own key. It cannot write, and it sees no
bookmark, follow, comment or account.
