import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/utils";

/**
 * The outline, the background and the shadow of a card, without the padding and the parts of `Card`. For a list, a table
 * or a panel that lays out its own content. `render` gives the element, such as a list or a section.
 */
export function CardFrame({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: { className: cn("rounded-xl border bg-card shadow-card", className), ...props },
    render,
  });
}
