import type { ReactNode } from "react";

import { EmptyState } from "./empty-state";

type PageStateProps = {
  /** What the reader can do next, side by side. */
  children?: ReactNode;
  description: ReactNode;
  icon: ReactNode;
  title: string;
  tone?: "danger" | "neutral" | "success" | "warning";
};

/** A page that has one thing to say: it was not found, it could not load, or a payment went through. */
export function PageState({
  children,
  description,
  icon,
  title,
  tone = "neutral",
}: PageStateProps) {
  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center px-4 py-12">
      <EmptyState
        className="min-h-[min(35rem,70svh)] flex-none"
        data-size="page"
        data-tone={tone}
        description={description}
        icon={icon}
        title={title}
      >
        {children ? (
          <div className="flex flex-wrap items-center justify-center gap-2">{children}</div>
        ) : null}
      </EmptyState>
    </main>
  );
}
