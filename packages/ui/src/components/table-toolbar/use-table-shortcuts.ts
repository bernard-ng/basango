import { type RefObject, useEffect, useEffectEvent } from "react";

type UseTableShortcutsOptions = {
  onClearSelection: () => void;
  onOpenFilters: () => void;
  searchRef: RefObject<HTMLInputElement | null>;
};

const busySelector = "[role=dialog], [role=alertdialog], [role=menu], [role=listbox]";

/** The keys of a list: "/" searches, "F" filters, "X" selects the row under the pointer, "Escape" clears the selection. */
export function useTableShortcuts({
  onClearSelection,
  onOpenFilters,
  searchRef,
}: UseTableShortcutsOptions) {
  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isTyping(event.target)
    ) {
      return;
    }

    if (document.querySelector(busySelector)) {
      return;
    }

    switch (event.key) {
      case "/":
        event.preventDefault();
        searchRef.current?.focus();
        break;
      case "f":
        event.preventDefault();
        onOpenFilters();
        break;
      case "x":
        document
          .querySelector<HTMLElement>('[data-slot="table-body"] tr:hover [data-slot="checkbox"]')
          ?.click();
        break;
      case "Escape":
        onClearSelection();
        break;
    }
  });

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}
