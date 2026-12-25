import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { BrandMark } from "./brand-mark";

type AuthLayoutProps = { children: ReactNode };

/** The page of every sign-in screen: the mark, one narrow column, and who may enter. */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 pt-10 pb-6 text-foreground dark:bg-linear-to-b dark:from-background dark:to-50% dark:to-sidebar">
      <div className="flex w-full max-w-80 flex-1 flex-col gap-8">
        <Link
          className="mt-auto self-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          to="/"
        >
          <BrandMark className="size-12 rounded-xl" />
          <span className="sr-only">Basango Dashboard home</span>
        </Link>
        {children}
        <p className="mt-auto text-balance text-center text-muted-foreground text-xs leading-5">
          Access is restricted to authorized Basango administrators.
        </p>
      </div>
    </main>
  );
}
