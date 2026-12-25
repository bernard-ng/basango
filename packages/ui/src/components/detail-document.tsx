import type { ReactNode } from "react";

import { CollapsibleSection } from "./collapsible-section";
import { PageColumn } from "./page-column";

type DetailDocumentProps = {
  /** The sections of the record, under its title. */
  children: ReactNode;
  /** What the record is, in one quiet line under its title. */
  description?: ReactNode;
  title: string;
};

type DetailDocumentSectionProps = {
  /** Round icon buttons that add to the section. They stay on screen when the section is folded. */
  actions?: ReactNode;
  children: ReactNode;
  count?: number;
  title: string;
};

/** The first part of a record: its name, then what it holds, in one readable column. */
export function DetailDocument({ children, description, title }: DetailDocumentProps) {
  return (
    <article>
      <PageColumn className="block px-4 py-6 @4xl/main:px-8 @4xl/main:pt-8 @4xl/main:pb-16 @6xl/main:px-12">
        <h1 className="type-title-page break-words">{title}</h1>
        {description ? <div className="mt-2">{description}</div> : null}
        <div className="mt-8 flex flex-col gap-8">{children}</div>
      </PageColumn>
    </article>
  );
}

export function DetailDocumentSection({
  actions,
  children,
  count,
  title,
}: DetailDocumentSectionProps) {
  return (
    <div className="relative">
      <CollapsibleSection count={count} headingClassName="mb-2 h-7" title={title}>
        {children}
      </CollapsibleSection>
      {actions ? (
        <div className="absolute top-0 right-0 flex items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
