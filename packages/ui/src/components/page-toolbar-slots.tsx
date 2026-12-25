import { type ReactNode, createContext, use, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

type SlotName = "actions" | "controls" | "search" | "views";

type SlotNodes = {
  label: string | null;
  nodes: Partial<Record<SlotName, HTMLElement | null>>;
  setLabel: (label: string | null) => void;
  slotRefs: Record<SlotName, (node: HTMLElement | null) => void>;
};

type SlotContentProps = { children: ReactNode };

const PageToolbarSlotsContext = createContext<SlotNodes | null>(null);

/** Lets a component deep in a page fill the page bar and the breadcrumb, next to the state they show. */
export function PageToolbarSlotsProvider({ children }: SlotContentProps) {
  const [nodes, setNodes] = useState<SlotNodes["nodes"]>({});
  const [label, setLabel] = useState<string | null>(null);

  const slotRefs = useMemo(() => {
    function slotRef(name: SlotName) {
      return (node: HTMLElement | null) => setNodes((current) => ({ ...current, [name]: node }));
    }

    return {
      actions: slotRef("actions"),
      controls: slotRef("controls"),
      search: slotRef("search"),
      views: slotRef("views"),
    };
  }, []);
  const slots = useMemo(() => ({ label, nodes, setLabel, slotRefs }), [label, nodes, slotRefs]);

  return <PageToolbarSlotsContext value={slots}>{children}</PageToolbarSlotsContext>;
}

/** A place of the page bar that a component deep in the page can fill. */
export function PageToolbarSlot({ name }: { name: SlotName }) {
  return <div className="contents" ref={use(PageToolbarSlotsContext)?.slotRefs[name]} />;
}

export function PageActions({ children }: SlotContentProps) {
  return <SlotContent name="actions">{children}</SlotContent>;
}

export function PageViews({ children }: SlotContentProps) {
  return <SlotContent name="views">{children}</SlotContent>;
}

/** Marks a page that is only a table. Its bar takes the search and the controls, from the first render on the server. */
export const TableBarContext = createContext(false);

export function useHasTableBar() {
  return use(TableBarContext);
}

export function PageTableSearch({ children }: SlotContentProps) {
  return <SlotContent name="search">{children}</SlotContent>;
}

export function PageTableControls({ children }: SlotContentProps) {
  return <SlotContent name="controls">{children}</SlotContent>;
}

function SlotContent({ children, name }: SlotContentProps & { name: SlotName }) {
  const node = use(PageToolbarSlotsContext)?.nodes[name];

  return node ? createPortal(children, node) : null;
}

/** Names the record on screen in the breadcrumb, which only knows the route. Without a label the route keeps its name. */
export function usePageLabel(label: string | undefined) {
  const setLabel = use(PageToolbarSlotsContext)?.setLabel;

  useEffect(() => {
    setLabel?.(label ?? null);

    return () => setLabel?.(null);
  }, [label, setLabel]);
}

export function useCurrentPageLabel() {
  return use(PageToolbarSlotsContext)?.label ?? null;
}
