import { PanelRightIcon } from "lucide-react";
import {
  type ReactNode,
  type RefObject,
  createContext,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "../lib/utils";
import { PageColumn } from "./page-column";
import { ToolbarButtonDot, ToolbarIconButton } from "./page-toolbar";
import { Skeleton } from "./skeleton";

type PanelPageProps = {
  children: ReactNode;
  /** Whether the panel shows before the reader opens or closes it. */
  isPanelDefaultOpen?: boolean;
  /** For a panel that acts on the content: on a narrow page it comes before the content, closed at first. */
  isPanelFirst?: boolean;
};

type PanelPageTriggerProps = {
  /** How many choices of the panel are in force. The button carries a dot. */
  activeCount?: number;
  /** What the panel holds, after "Hide" or "Show". */
  name: string;
};

type PanelPagePartProps = { children: ReactNode };

type PanelState = {
  id: string;
  /** Until the reader chooses, the stylesheet decides from the width of the page. */
  isAutomatic: boolean;
  isFirst: boolean;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
};

/** The width from which the panel is beside the content: `@4xl/main` in the classes, 56rem in `components.css`. */
const WIDE_PAGE = 896;

const PanelPageContext = createContext<PanelState | null>(null);

/**
 * The `main` of a page that has a bar, its content, and often a panel that opens on the right. It takes a `PageToolbar`,
 * then a `PanelPageBody`. A page without a panel leaves out `PanelPageTrigger` and `PanelPageAside`.
 */
export function PanelPage({
  children,
  isPanelDefaultOpen = true,
  isPanelFirst = false,
}: PanelPageProps) {
  const id = useId();
  const pageRef = useRef<HTMLElement>(null);
  const isWide = useIsWide(pageRef);
  const [panelChoice, setPanelChoice] = useState<boolean>();
  const isOpen = panelChoice ?? (isPanelDefaultOpen && (isWide || !isPanelFirst));
  // The server does not know the width.
  const isAutomatic = panelChoice === undefined && isPanelDefaultOpen && isPanelFirst;
  const panel = useMemo(
    () => ({ id, isAutomatic, isFirst: isPanelFirst, isOpen, setOpen: setPanelChoice }),
    [id, isAutomatic, isOpen, isPanelFirst],
  );

  return (
    <PanelPageContext value={panel}>
      <main className="flex flex-col gap-4" ref={pageRef}>
        {children}
      </main>
    </PanelPageContext>
  );
}

/** The button that opens and closes the panel. It goes in the `panel` of `PageToolbarActions`. */
export function PanelPageTrigger({ activeCount = 0, name }: PanelPageTriggerProps) {
  const { id, isOpen, setOpen } = usePanel();

  return (
    <ToolbarIconButton
      aria-controls={id}
      aria-pressed={isOpen}
      className="relative"
      data-slot="panel-page-trigger"
      label={`${isOpen ? "Hide" : "Show"} ${name}${activeCount > 0 ? `, ${activeCount} active` : ""}`}
      onClick={() => setOpen(!isOpen)}
    >
      <PanelRightIcon />
      {activeCount > 0 ? <ToolbarButtonDot /> : null}
    </ToolbarIconButton>
  );
}

/** What is under the bar. */
export function PanelPageBody({ children }: PanelPagePartProps) {
  return (
    <div className="-mt-4 flex flex-col gap-4 @4xl/main:flex-row" data-slot="page-body">
      {children}
    </div>
  );
}

export function PanelPageContent({ children }: PanelPagePartProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 pt-2" data-slot="page-content">
      {children}
    </div>
  );
}

/** The column on the right, after the content. */
export function PanelPageAside({ children }: PanelPagePartProps) {
  const { id, isAutomatic, isFirst, isOpen } = usePanel();

  return (
    <div
      className={cn(isFirst && "order-first @4xl/main:order-none")}
      data-first={isFirst || undefined}
      data-slot="detail-panel"
      data-state={isAutomatic ? "auto" : isOpen ? "open" : "closed"}
      id={id}
      inert={!isOpen}
    >
      <div>{children}</div>
    </div>
  );
}

/** The page of a record while it loads. */
export function PanelPageSkeleton() {
  return (
    <main aria-busy="true" className="flex flex-col gap-4">
      <div className="-mx-4 -mt-4 flex h-11 items-center gap-2 p-2">
        <Skeleton className="size-7 rounded-full" />
        <Skeleton className="h-7 w-20 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <div className="-mt-4 flex gap-4">
        <PageColumn className="gap-0 px-12 pt-10 @4xl/main:px-12">
          <Skeleton className="h-8 w-72 max-w-full" />
          <Skeleton className="mt-10 h-32" />
        </PageColumn>
        <Skeleton className="hidden h-72 w-(--panel-width) rounded-xl @4xl/main:block" />
      </div>
    </main>
  );
}

function usePanel() {
  const panel = use(PanelPageContext);

  if (!panel) {
    throw new Error("The parts of a panel page must be inside PanelPage.");
  }

  return panel;
}

// The page also narrows when the sidebar opens, so the window says too little.
function useIsWide(pageRef: RefObject<HTMLElement | null>) {
  const [isWide, setIsWide] = useState(true);

  useEffect(() => {
    const page = pageRef.current;

    if (!page || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(() => setIsWide(page.clientWidth >= WIDE_PAGE));

    observer.observe(page);

    return () => observer.disconnect();
  }, [pageRef]);

  return isWide;
}
