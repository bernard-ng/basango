import { cn } from "@basango/ui/lib/utils";
import { Markdown, type MarkdownComponents } from "@tanstack/markdown/react";

type ArticleBodyProps = { children: string };

const markdownComponents = {
  a({ className, href, ...props }) {
    const isExternal = href?.startsWith("http://") || href?.startsWith("https://");

    return (
      <a
        {...props}
        className={cn("font-medium text-primary underline underline-offset-4", className)}
        href={href}
        rel={isExternal ? "nofollow noopener noreferrer" : props.rel}
        target={isExternal ? "_blank" : props.target}
      />
    );
  },
  blockquote({ className, ...props }) {
    return (
      <blockquote
        className={cn("border-border-strong border-l-2 pl-4 text-muted-foreground", className)}
        {...props}
      />
    );
  },
  code({ className, ...props }) {
    return (
      <code
        className={cn("rounded bg-muted px-1.5 py-0.5 font-mono text-sm", className)}
        {...props}
      />
    );
  },
  h1({ className, ...props }) {
    return <h1 className={cn("type-title-page", className)} {...props} />;
  },
  h2({ className, ...props }) {
    return <h2 className={cn("font-semibold text-lg leading-7", className)} {...props} />;
  },
  h3({ className, ...props }) {
    return <h3 className={cn("type-title-part", className)} {...props} />;
  },
  img({ alt, className, ...props }) {
    return (
      <img
        {...props}
        alt={alt ?? ""}
        className={cn("rounded-xl border", className)}
        loading="lazy"
      />
    );
  },
  ol({ className, ...props }) {
    return <ol className={cn("ml-6 list-decimal space-y-1", className)} {...props} />;
  },
  p({ className, ...props }) {
    return <p className={className} {...props} />;
  },
  pre({ className, ...props }) {
    return <pre className={cn("overflow-x-auto rounded-lg bg-muted p-4", className)} {...props} />;
  },
  table({ className, ...props }) {
    return (
      <div className="overflow-x-auto">
        <table className={cn("w-full border-collapse text-sm", className)} {...props} />
      </div>
    );
  },
  td({ className, ...props }) {
    return <td className={cn("border px-3 py-2 align-top", className)} {...props} />;
  },
  th({ className, ...props }) {
    return <th className={cn("border bg-muted px-3 py-2 text-left", className)} {...props} />;
  },
  ul({ className, ...props }) {
    return <ul className={cn("ml-6 list-disc space-y-1", className)} {...props} />;
  },
} satisfies MarkdownComponents;

/** The text of an article, as the source published it. */
export function ArticleBody({ children }: ArticleBodyProps) {
  return (
    <div className="flex flex-col gap-4 text-[0.9375rem] text-foreground leading-7">
      <Markdown components={markdownComponents}>{children}</Markdown>
    </div>
  );
}
