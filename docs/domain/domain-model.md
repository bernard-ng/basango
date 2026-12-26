# Domain model

Basango collects the news published by Congolese media and makes it readable, searchable and usable for research. It has
three bounded contexts.

| Context | Owns | Users |
| --- | --- | --- |
| [Content](content/README.md) | The sources, the articles and what readers do with them | Readers, administrators, AI clients |
| [Identity](identity/README.md) | Who may use Basango | Readers, administrators |
| [Ingestion](ingestion/README.md) | How the collection is going | Administrators, crawlers |

Ingestion data is disposable. Losing it hides what the crawlers did, but no article is lost.

## Terms

| Term | Meaning |
| --- | --- |
| Source | A media outlet whose articles are collected. Its name is its domain, such as `radiookapi.net` |
| Article | One text published by a source, identified by its link |
| Label | A category name given to an article by its source. Each source has its own |
| Category | One of Basango's own categories, the same for every source |
| Candidate | A label that belongs to a category |
| Credibility | A judgment on a source: its bias, its reliability and its transparency |
| Coverage | The share of the articles of a source that Basango has collected |
| Bookmark | A named collection of articles kept by a reader |
| Agent | One crawler installation, with a permanent name |
| Run | One crawl of one source by one agent |
| Signal | A fact that an agent reports about itself or about a run |
| Reader | A person with an account |
| Administrator | A reader who may also use the dashboard |
