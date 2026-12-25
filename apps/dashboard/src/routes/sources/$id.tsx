import { createFileRoute } from "@tanstack/react-router";

import { requireAdminSession } from "#dashboard/app/auth/route-guards";
import { breadcrumbs } from "#dashboard/app/routes/breadcrumbs";
import { SourceDetailsPage } from "#dashboard/features/content/sources/pages/source-details-page";

export const Route = createFileRoute("/sources/$id")({
  beforeLoad: ({ location }) => requireAdminSession(location.href),
  loader: async ({ context, params }) => {
    const sourceQuery = context.trpc.sources.getById.queryOptions({ id: params.id });

    void context.queryClient.prefetchQuery(
      context.trpc.sources.getCategoryDistribution.queryOptions({ id: params.id }),
    );
    void context.queryClient.prefetchQuery(
      context.trpc.sources.getPublications.queryOptions({ id: params.id }),
    );
    void context.queryClient.prefetchQuery(context.trpc.categories.list.queryOptions());
    void context.queryClient.prefetchQuery(
      context.trpc.articles.list.queryOptions({ limit: 12, page: 1, sourceId: params.id }),
    );

    return context.queryClient.ensureQueryData(sourceQuery);
  },
  head: () => ({
    meta: [{ title: "Source Details | Basango Dashboard" }],
  }),
  component: SourceDetailsRoute,
  staticData: {
    breadcrumb: breadcrumbs.content(
      { label: "Sources", to: "/sources" },
      { label: "Source details" },
    ),
  },
});

function SourceDetailsRoute() {
  const { id } = Route.useParams();

  return <SourceDetailsPage sourceId={id} />;
}
