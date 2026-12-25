import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { type ComponentProps, useCallback } from "react";
import { type DayButton, DayPicker, type Locale, getDefaultClassNames } from "react-day-picker";

import { cn } from "../lib/utils";
import { Button, buttonVariants } from "./button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: ComponentProps<typeof DayPicker> & {
  buttonVariant?: ComponentProps<typeof Button>["variant"];
}) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      captionLayout={captionLayout}
      className={cn(
        "group/calendar bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      classNames={{
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-lg p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-lg p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous,
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label,
        ),
        day: cn(
          "group/day relative h-full w-full p-0 text-center select-none [--range:color-mix(in_srgb,var(--primary)_26%,transparent)]",
          defaultClassNames.day,
        ),
        disabled: defaultClassNames.disabled,
        dropdown: cn("absolute inset-0 bg-popover opacity-0", defaultClassNames.dropdown),
        dropdown_root: cn("relative rounded-(--cell-radius)", defaultClassNames.dropdown_root),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption,
        ),
        month_grid: cn(
          // Saturday and Sunday are the last two columns: one block behind both, from the names of the days to the last week.
          "relative w-full border-collapse before:absolute before:inset-y-0 before:right-0 before:w-[calc(200%/7)] before:rounded-lg before:bg-muted before:opacity-55",
          defaultClassNames.month_grid,
        ),
        months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav,
        ),
        outside: defaultClassNames.outside,
        range_end: cn(
          String.raw`relative isolate z-0 not-[.rdp-range\_start]:bg-linear-to-l not-[.rdp-range\_start]:from-transparent not-[.rdp-range\_start]:from-50% not-[.rdp-range\_start]:to-(--range) not-[.rdp-range\_start]:to-50%`,
          defaultClassNames.range_end,
        ),
        range_middle: cn("bg-(--range)", defaultClassNames.range_middle),
        range_start: cn(
          String.raw`relative isolate z-0 not-[.rdp-range\_end]:bg-linear-to-r not-[.rdp-range\_end]:from-transparent not-[.rdp-range\_end]:from-50% not-[.rdp-range\_end]:to-(--range) not-[.rdp-range\_end]:to-50%`,
          defaultClassNames.range_start,
        ),
        root: cn("w-fit", defaultClassNames.root),
        today: defaultClassNames.today,
        week: cn("relative mt-0.5 flex w-full", defaultClassNames.week),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number,
        ),
        week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none",
          defaultClassNames.weekday,
        ),
        weekdays: cn("relative flex h-8 items-center border-b", defaultClassNames.weekdays),
        ...classNames,
      }}
      components={{
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return <ChevronLeftIcon className={cn("size-4", className)} {...props} />;
          }

          if (orientation === "right") {
            return <ChevronRightIcon className={cn("size-4", className)} {...props} />;
          }

          return <ChevronDownIcon className={cn("size-4", className)} {...props} />;
        },
        DayButton: ({ ...props }) => <CalendarDayButton locale={locale} {...props} />,
        Root: ({ className, rootRef, ...props }) => {
          return <div className={cn(className)} data-slot="calendar" ref={rootRef} {...props} />;
        },
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          );
        },
        ...components,
      }}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code ?? "fr-FR", {
            month: "short",
            timeZone: "Africa/Lubumbashi",
          }),
        ...formatters,
      }}
      locale={locale}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames();
  const isChosen = modifiers.range_start || modifiers.range_end;

  const focusDayButton = useCallback(
    (node: HTMLButtonElement | null) => {
      if (modifiers.focused) {
        node?.focus();
      }
    },
    [modifiers.focused],
  );

  return (
    <Button
      className={cn(
        "relative isolate z-10 mx-auto flex size-8 min-w-0 flex-col gap-1 border-0 leading-none font-normal tabular-nums group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 [&>span]:text-xs [&>span]:opacity-70",
        // Four levels of text: a day of the month, a weekend, a day of another month or out of reach, and a chosen end.
        dayTone(modifiers),
        modifiers.today && !isChosen && "font-semibold inset-ring-1 inset-ring-border-strong",
        defaultClassNames.day,
        className,
      )}
      data-day={day.date.toLocaleDateString(locale?.code ?? "fr-FR", {
        timeZone: "Africa/Lubumbashi",
      })}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-range-start={modifiers.range_start}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      ref={focusDayButton}
      size="icon"
      variant="ghost"
      {...props}
    />
  );
}

function dayTone(modifiers: ComponentProps<typeof DayButton>["modifiers"]) {
  if (modifiers.outside || modifiers.disabled) {
    return "text-foreground/36 hover:bg-transparent hover:text-foreground/36 disabled:opacity-100 dark:hover:bg-transparent";
  }

  if (modifiers.range_start || modifiers.range_end) {
    return "bg-primary font-medium text-white hover:bg-primary hover:text-white dark:hover:bg-primary";
  }

  return cn(
    "text-foreground hover:bg-transparent dark:hover:bg-transparent",
    !modifiers.range_middle &&
      "group-nth-[n+6]/day:text-foreground/68 group-nth-[n+6]/day:hover:text-foreground/68",
  );
}

export { Calendar, CalendarDayButton };
