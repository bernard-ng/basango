const focusClassName =
  "outline-none focus-visible:border-primary focus-visible:ring-[0.5px] focus-visible:ring-primary aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive";

/*
 * A browser paints the fields it fills in its own blue, and stops at the edge of the field when a button stands beside
 * it. That color cannot be overridden, so it is clipped to the text, which keeps the color of the theme, and the field
 * paints its own background back.
 */
const autofillClassName =
  "autofill:bg-clip-text autofill:caret-foreground autofill:shadow-[inset_0_0_0_100vmax_var(--field)] autofill:[-webkit-text-fill-color:var(--foreground)]";

/** A field the reader types in: the color of what is behind it, inside a visible line. */
export const fieldClassName = `rounded-lg border border-field-border bg-field text-base transition-colors duration-150 placeholder:text-placeholder disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ${focusClassName} ${autofillClassName}`;

/** A field that opens a list or a calendar: filled, so that it reads as a button. A search list has the same colors. */
export const chooserClassName = `rounded-lg border border-chooser-border bg-chooser text-base font-medium shadow-(--chooser-shadow) transition-colors duration-150 select-none hover:bg-chooser-hover disabled:cursor-not-allowed disabled:opacity-50 data-popup-open:bg-chooser-hover md:text-sm ${focusClassName}`;
