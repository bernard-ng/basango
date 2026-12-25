"use client";

import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@basango/ui/components/input-group";
import { Spinner } from "@basango/ui/components/spinner";
import { optionClassName, popupClassName } from "@basango/ui/lib/menu-styles";
import { cn } from "@basango/ui/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { NewspaperIcon, SearchIcon, XIcon } from "lucide-react";
import { type FocusEvent, type FormEvent, type KeyboardEvent, useEffect, useState } from "react";

import { useTRPC } from "#dashboard/app/trpc/client";

import { ARTICLE_SEARCH_EXAMPLES } from "../article-search-examples";

const AUTOCOMPLETE_DELAY_MS = 250;
const AUTOCOMPLETE_LIMIT = 5;

type SearchSuggestion = RouterOutputs["articles"]["search"]["items"][number];

type ArticleSearchBoxProps = {
  initialQuery: string;
  onSearch: (query: string) => void;
};

const suggestionClassName = cn(
  optionClassName,
  "min-h-8 w-full text-left outline-none transition-colors duration-100 hover:bg-accent focus-visible:bg-accent",
);

/** The search field. Under it, the articles whose title matches, or examples before the reader types. */
export function ArticleSearchBox({ initialQuery, onSearch }: ArticleSearchBoxProps) {
  const trpc = useTRPC();
  const [inputQuery, setInputQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebouncedValue(inputQuery, AUTOCOMPLETE_DELAY_MS).trim();
  const normalizedInput = inputQuery.trim();
  const suggestions = useQuery({
    ...trpc.articles.search.queryOptions({
      limit: AUTOCOMPLETE_LIMIT,
      page: 1,
      query: debouncedQuery || "_",
      scope: "title",
    }),
    enabled: isOpen && debouncedQuery.length >= 2,
  });

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) {
      return;
    }

    setIsOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch(normalizedInput);
  }

  function runSearch(query: string) {
    if (!query) {
      return;
    }

    setInputQuery(query);
    setIsOpen(false);
    onSearch(query);
  }

  return (
    <form
      className="relative z-10"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onSubmit={handleSubmit}
      role="search"
    >
      <InputGroup className="h-10">
        <InputGroupAddon align="inline-start" className="pl-3">
          {suggestions.isFetching ? <Spinner className="size-4" /> : <SearchIcon />}
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Search the article archive"
          autoComplete="off"
          className="h-full [&::-webkit-search-cancel-button]:hidden"
          maxLength={512}
          onChange={(event) => {
            setInputQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search titles and full article text…"
          type="search"
          value={inputQuery}
        />
        {inputQuery ? (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label="Clear the search field"
              onClick={() => setInputQuery("")}
              size="icon-xs"
            >
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        ) : null}
      </InputGroup>

      {isOpen ? (
        <div className={cn(popupClassName, "absolute inset-x-0 top-full mt-1.5 p-1")}>
          {normalizedInput ? (
            <button
              className={suggestionClassName}
              onClick={() => runSearch(normalizedInput)}
              type="button"
            >
              <SearchIcon className="text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate font-medium">
                Search for “{normalizedInput}”
              </span>
            </button>
          ) : (
            <p className="px-2 py-1.5 text-muted-foreground text-xs">Try a search</p>
          )}
          {normalizedInput.length >= 2
            ? suggestions.data?.items.map((article) => (
                <SuggestionItem article={article} key={article.id} />
              ))
            : ARTICLE_SEARCH_EXAMPLES.map((example) => (
                <button
                  className={suggestionClassName}
                  key={example}
                  onClick={() => runSearch(example)}
                  type="button"
                >
                  <SearchIcon className="text-muted-foreground" />
                  {example}
                </button>
              ))}
        </div>
      ) : null}
    </form>
  );
}

function SuggestionItem({ article }: { article: SearchSuggestion }) {
  return (
    <Link className={suggestionClassName} params={{ id: article.id }} to="/articles/$id">
      <NewspaperIcon className="text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate">{article.title}</span>
      <span className="max-w-40 shrink-0 truncate text-muted-foreground text-xs">
        {article.source.displayName ?? article.source.name}
      </span>
    </Link>
  );
}

function useDebouncedValue(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedValue(value), delay);

    return () => window.clearTimeout(timeout);
  }, [delay, value]);

  return debouncedValue;
}
