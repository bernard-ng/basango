"use client";

import { Button } from "@basango/ui/components/button";
import { Calendar } from "@basango/ui/components/calendar";
import { CaretIcon } from "@basango/ui/components/caret-icon";
import { Popover, PopoverContent, PopoverTrigger } from "@basango/ui/components/popover";
import { useBrowserReady } from "@basango/ui/hooks/use-browser-ready";
import { optionClassName } from "@basango/ui/lib/menu-styles";
import { cn } from "@basango/ui/lib/utils";
import { differenceInCalendarDays, format, subDays } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { parseAsIsoDate, useQueryStates } from "nuqs";
import { useMemo, useState } from "react";
import { DateRange } from "react-day-picker";

const DEFAULT_PERIOD_OPTIONS = [
  { label: "Last 7 days", value: 7 },
  { label: "Last 30 days", value: 30 },
  { label: "Last 3 months", value: 90 },
  { label: "Last 6 months", value: 180 },
  { label: "Last 12 months", value: 365 },
] as const;

const createRangeFromDays = (days: number): DateRange => {
  const end = new Date();

  return {
    from: subDays(end, Math.max(days - 1, 0)),
    to: end,
  };
};

type ChartPeriodFilterOptions = {
  defaultDays?: number;
  paramKey?: string;
};

export function useChartPeriodFilter(options: ChartPeriodFilterOptions = {}) {
  const { defaultDays = 30, paramKey = "chartPeriod" } = options;
  const fromKey = `${paramKey}From`;
  const toKey = `${paramKey}To`;

  const defaultRange = useMemo(() => createRangeFromDays(defaultDays), [defaultDays]);

  const [state, setState] = useQueryStates({
    [fromKey]: parseAsIsoDate,
    [toKey]: parseAsIsoDate,
  });

  const from = state[fromKey] ?? undefined;
  const to = state[toKey] ?? undefined;

  const selectedRange = useMemo(() => {
    if (from || to) {
      return { from, to };
    }

    return undefined;
  }, [from, to]);

  const calendarRange: DateRange | undefined = useMemo(() => {
    if (from && to) {
      return { from, to };
    }

    return defaultRange;
  }, [defaultRange, from, to]);

  const range = useMemo(() => formatDomainDateRange(calendarRange), [calendarRange]);

  return {
    calendarRange,
    defaultDays,
    keys: { fromKey, toKey },
    range,
    selectedRange,
    setState,
  };
}

type ChartPeriodPickerProps = ChartPeriodFilterOptions & {
  options?: ReadonlyArray<{ label: string; value: number }>;
};

export function ChartPeriodPicker({
  defaultDays = 30,
  options = DEFAULT_PERIOD_OPTIONS,
  paramKey = "chartPeriod",
  disabled,
}: ChartPeriodPickerProps & { disabled?: boolean }) {
  const { calendarRange, selectedRange, keys, setState } = useChartPeriodFilter({
    defaultDays,
    paramKey,
  });
  const [open, setOpen] = useState(false);
  const isBrowserReady = useBrowserReady();

  const calendarDisabled = useMemo(
    () => (isBrowserReady ? { after: new Date() } : undefined),
    [isBrowserReady],
  );

  const presetValue = useMemo(() => {
    if (!calendarRange?.from || !calendarRange.to) {
      return undefined;
    }

    const days = differenceInCalendarDays(calendarRange.to, calendarRange.from) + 1;
    const endsToday = differenceInCalendarDays(new Date(), calendarRange.to) === 0;

    return endsToday ? options.find((option) => option.value === days) : undefined;
  }, [calendarRange, options]);

  function handlePresetChange(days: number) {
    const presetRange = createRangeFromDays(days);

    void setState({
      [keys.fromKey]: presetRange.from ?? null,
      [keys.toKey]: presetRange.to ?? null,
    });
  }

  const handleCalendarSelect = (value: DateRange | undefined) => {
    if (value?.from && value?.to) {
      setState({
        [keys.fromKey]: value.from,
        [keys.toKey]: value.to,
      });
    } else {
      setState({
        [keys.fromKey]: null,
        [keys.toKey]: null,
      });
    }
  };

  const displayLabel = presetValue?.label ?? formatDateRange(calendarRange) ?? "Select range";

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        disabled={disabled}
        render={<Button aria-label={`Period: ${displayLabel}`} size="sm" variant="outline" />}
      >
        <CalendarIcon className="text-muted-foreground" />
        <span className="truncate">{displayLabel}</span>
        <CaretIcon />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto gap-0 p-0" sideOffset={6}>
        <div className="flex flex-col sm:flex-row">
          <div className="flex flex-wrap gap-px border-b p-1.5 sm:w-40 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0">
            {options.map((option) => (
              <button
                aria-pressed={option === presetValue}
                className={cn(
                  optionClassName,
                  "transition-colors duration-100 hover:bg-accent aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-accent-foreground",
                )}
                key={option.value}
                onClick={() => handlePresetChange(option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <Calendar
            className="p-3"
            disabled={calendarDisabled}
            mode="range"
            numberOfMonths={1}
            onSelect={handleCalendarSelect}
            selected={selectedRange ?? calendarRange}
          />
        </div>
        <div className="flex items-center justify-end gap-2 border-t p-2">
          <Button
            onClick={() => void setState({ [keys.fromKey]: null, [keys.toKey]: null })}
            size="sm"
            type="button"
            variant="ghost"
          >
            Reset
          </Button>
          <Button onClick={() => setOpen(false)} size="sm" type="button">
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function formatDateRange(range?: DateRange) {
  if (!range?.from || !range?.to) return null;

  return `${format(range.from, "MMM d, yyyy")} – ${format(range.to, "MMM d, yyyy")}`;
}

function formatDomainDateRange(range?: DateRange) {
  if (!range?.from || !range?.to) return undefined;

  return { end: range.to, start: range.from };
}
