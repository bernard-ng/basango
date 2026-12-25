"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import { Button } from "@basango/ui/components/button";
import { CardFrame } from "@basango/ui/components/card-frame";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@basango/ui/components/dropdown-menu";
import { RecordLink } from "@basango/ui/components/record-list";
import { Skeleton } from "@basango/ui/components/skeleton";
import { Link } from "@tanstack/react-router";
import { ExternalLinkIcon, Link2Icon, MoreHorizontalIcon, NewspaperIcon } from "lucide-react";

import { formatDate, formatRelativeTime } from "#dashboard/app/utils/formatters";

import { copyArticleLink } from "../copy-article-link";

type Article = RouterOutputs["articles"]["list"]["items"][number];

type ArticleCardProps = {
  article: Article;
};

/** One article of the feed. The whole card opens it; the menu stays above the link. */
export function ArticleCard({ article }: ArticleCardProps) {
  const description =
    ("metadata" in article ? article.metadata?.description : undefined) ?? article.excerpt;

  return (
    <CardFrame
      className="group/article relative flex min-w-0 flex-col overflow-hidden transition-colors duration-150 focus-within:bg-row-hover hover:bg-row-hover"
      render={<article />}
    >
      <div className="flex aspect-video items-center justify-center overflow-hidden border-b bg-muted text-muted-foreground">
        {article.image ? (
          <img
            alt=""
            className="size-full object-cover"
            decoding="async"
            loading="lazy"
            src={article.image}
          />
        ) : (
          <NewspaperIcon aria-hidden="true" className="size-6 opacity-50" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pt-3 pb-2">
        <h2 className="line-clamp-2 font-medium text-sm">
          <RecordLink
            className="after:rounded-xl"
            render={<Link params={{ id: article.id }} to="/articles/$id" />}
          >
            {article.title}
          </RecordLink>
        </h2>
        <p className="line-clamp-2 text-muted-foreground text-xs leading-4.5">
          {description ?? "No description was provided for this article."}
        </p>
        <div className="mt-auto flex h-7 items-center gap-1.5 text-muted-foreground text-xs">
          <span className="truncate text-foreground">{article.source?.name}</span>
          <span aria-hidden="true">·</span>
          <time
            className="shrink-0"
            dateTime={article.publishedAt.toISOString()}
            suppressHydrationWarning
            title={formatDate(article.publishedAt.toISOString(), "PPp", false)}
          >
            {formatRelativeTime(article.publishedAt)}
          </time>
          {article.readingTime ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="shrink-0">{article.readingTime} min</span>
            </>
          ) : null}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  aria-label={`Actions for ${article.title}`}
                  className="relative z-1 -mr-1.5 ml-auto"
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem
                render={
                  <a
                    aria-label={`Open original article: ${article.title}`}
                    href={article.link}
                    rel="noreferrer"
                    target="_blank"
                  />
                }
              >
                <ExternalLinkIcon />
                Open original
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => copyArticleLink(article.link)}>
                <Link2Icon />
                Copy link
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </CardFrame>
  );
}

export function ArticleCardSkeleton() {
  return (
    <CardFrame className="flex flex-col overflow-hidden">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="flex flex-col gap-2 px-4 py-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="mt-3 h-3 w-1/2" />
      </div>
    </CardFrame>
  );
}
