/** The box of every menu, select, combobox and popover. It grows from its trigger, and leaves faster than it comes. */
export const popupClassName =
  "origin-(--transform-origin) rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-menu duration-120 ease-out-quart data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98";

/** The row of every option: 32px high, its content 14px from the edge of the menu. Its icon is dimmer than its text. */
export const optionClassName =
  "relative flex min-h-8 cursor-default items-center gap-2 rounded-lg px-2 py-1 font-[450] text-menu-foreground text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:text-accent-foreground data-popup-open:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export const menuSeparatorClassName = "-mx-1.5 my-1.5 h-[0.5px] bg-border";
