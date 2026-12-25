import { ListPage } from "@basango/ui/components/list-page";
import { PageHeader } from "@basango/ui/components/page-header";
import { PageToolbar } from "@basango/ui/components/page-toolbar";

import { ArticlesFeed } from "../components/articles-feed";
import { CategoryPills } from "../components/category-pills";

export function ArticlesPage() {
  return (
    <ListPage>
      <PageToolbar>
        <CategoryPills />
      </PageToolbar>
      <PageHeader
        description="The articles Basango collected, most recent first."
        title="Articles"
      />
      <ArticlesFeed />
    </ListPage>
  );
}
