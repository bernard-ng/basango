import { createFileRoute } from "@tanstack/react-router";

import { requireAdminSession } from "#dashboard/app/auth/route-guards";
import { breadcrumbs } from "#dashboard/app/routes/breadcrumbs";
import { ArticleDetailsPage } from "#dashboard/features/content/articles/pages/article-details-page";

export const Route = createFileRoute("/articles/$id")({
  beforeLoad: ({ location }) => requireAdminSession(location.href),
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      context.trpc.articles.getById.queryOptions({ id: params.id }),
    ),
  head: () => ({
    meta: [{ title: "Article Details | Basango Dashboard" }],
  }),
  component: ArticleDetailsRoute,
  staticData: {
    breadcrumb: breadcrumbs.content(
      { label: "Articles", to: "/articles" },
      { label: "Article details" },
    ),
  },
});

function ArticleDetailsRoute() {
  const { id } = Route.useParams();

  return <ArticleDetailsPage articleId={id} />;
}
