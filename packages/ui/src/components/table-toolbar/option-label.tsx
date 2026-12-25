import { StatusDot } from "../status-dot";
import type { TableFacetOption } from "./table-filters";

type OptionLabelProps = { option: TableFacetOption };

export function OptionLabel({ option }: OptionLabelProps) {
  if (option.tone) {
    return (
      <StatusDot className="text-inherit [font-size:inherit]" tone={option.tone}>
        {option.label}
      </StatusDot>
    );
  }

  const Icon = option.icon;

  return (
    <>
      {Icon ? <Icon className="text-muted-foreground" /> : null}
      <span className="truncate">{option.label}</span>
    </>
  );
}
