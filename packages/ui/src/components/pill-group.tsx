import { useEffect, useRef } from "react";

import { formatNumber } from "../lib/format";
import { ToolbarPill } from "./page-toolbar";

export type PillOption<TValue extends string> = { count?: number; label: string; value: TValue };

type PillGroupProps<TValue extends string> = {
  label: string;
  onChange: (value: TValue) => void;
  options: readonly PillOption<TValue>[];
  value: TValue;
};

/** The parts of a page, in its bar: one pill each, with a count when it is known. On a narrow page they stay on one line that scrolls. */
export function PillGroup<TValue extends string>({
  label,
  onChange,
  options,
  value,
}: PillGroupProps<TValue>) {
  const groupRef = useRef<HTMLFieldSetElement>(null);

  // The counts arrive after the page and widen the line.
  const counts = options.map((option) => option.count).join();

  // On a narrow page the current pill can be outside the line, which only the browser can measure.
  useEffect(() => {
    const group = groupRef.current;
    const pill = group?.querySelector('[aria-pressed="true"]');

    if (!group || !pill || group.scrollWidth <= group.clientWidth) {
      return;
    }

    const groupBox = group.getBoundingClientRect();
    const pillBox = pill.getBoundingClientRect();

    group.scrollLeft += pillBox.left + pillBox.width / 2 - (groupBox.left + groupBox.width / 2);
  }, [counts, value]);

  return (
    <fieldset
      aria-label={label}
      className="-m-1 flex min-w-0 max-w-[calc(100%+0.5rem)] items-center gap-2 overflow-x-auto p-1 [scrollbar-width:none] *:shrink-0"
      ref={groupRef}
    >
      {options.map((option) => (
        <ToolbarPill
          aria-pressed={option.value === value}
          key={option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
          {option.count === undefined ? null : (
            <span className="-mr-1 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-muted px-1.5 text-2xs text-foreground tabular-nums in-aria-pressed:bg-background">
              {formatNumber(option.count)}
            </span>
          )}
        </ToolbarPill>
      ))}
    </fieldset>
  );
}
