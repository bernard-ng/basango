import { SearchIcon, XIcon } from "lucide-react";
import type { RefObject } from "react";

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../input-group";

type TableSearchProps = {
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder: string;
  searchRef: RefObject<HTMLInputElement | null>;
  value: string;
};

/** The search of a list reads as a line of the bar. It becomes a field when it has the focus. */
export function TableSearch({
  onChange,
  onClear,
  placeholder,
  searchRef,
  value,
}: TableSearchProps) {
  return (
    <InputGroup className="h-7 w-80 max-w-full rounded-full border-transparent bg-transparent has-[[data-slot=input-group-control]:focus-visible]:bg-field has-[[data-slot=input-group-control]:focus-visible]:ring-0">
      <InputGroupInput
        aria-label={placeholder}
        className="text-ellipsis"
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            onClear();
            event.currentTarget.blur();
          }
        }}
        placeholder={`${placeholder}…`}
        ref={searchRef}
        value={value}
      />
      <InputGroupAddon>
        <SearchIcon className="size-3.5" />
      </InputGroupAddon>
      {value ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Clear search" onClick={onClear} size="icon-xs">
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}
