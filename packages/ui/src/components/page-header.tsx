import type { ReactNode } from "react";

import { cn } from "../lib/utils";

type PageHeaderProps = {
  className?: string;
  description?: ReactNode;
  title: ReactNode;
};

/** The title of a page and the sentence under it. */
export function PageHeader({ className, description, title }: PageHeaderProps) {
  return (
    <div className={cn("flex max-w-[72ch] flex-col gap-1", className)}>
      <h1 className="type-title-page">{title}</h1>
      {description ? <p className="type-body-muted">{description}</p> : null}
    </div>
  );
}
