import { Command as CommandPrimitive } from "cmdk";
import { CheckIcon } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./dialog";
import { ShortcutKeys } from "./shortcut-keys";

function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
        className,
      )}
      data-slot="command"
      {...props}
    />
  );
}

type CommandDialogProps = {
  /** The input, then the list. */
  children: ReactNode;
  description?: string;
  finalFocus?: ComponentProps<typeof DialogContent>["finalFocus"];
  onOpenChange: ComponentProps<typeof Dialog>["onOpenChange"];
  open: boolean;
  /** Turn it off when the caller finds the results itself. */
  shouldFilter?: boolean;
  /** Read by screen readers. The placeholder of the input says it to the others. */
  title: string;
  trigger?: ReactElement;
};

/** A window that searches: one line to type in, and the results under it. Every such window has this frame. */
function CommandDialog({
  children,
  description,
  finalFocus,
  onOpenChange,
  open,
  shouldFilter,
  title,
  trigger,
}: CommandDialogProps) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        className="gap-0 overflow-hidden rounded-xl border-popover-border bg-popover p-0 sm:max-w-[45rem]"
        data-layout="command"
        finalFocus={finalFocus}
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        {description ? (
          <DialogDescription className="sr-only">{description}</DialogDescription>
        ) : null}
        <Command
          className="group/command min-w-0 rounded-none! p-0"
          data-size="lg"
          shouldFilter={shouldFilter}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/** The search line. It has no frame: the window, or the popover, is the field. */
function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <CommandPrimitive.Input
      className={cn(
        "h-9 w-full shrink-0 bg-transparent px-3 text-sm text-foreground outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        "group-data-[size=lg]/command:h-13 group-data-[size=lg]/command:px-4.5 group-data-[size=lg]/command:text-base",
        className,
      )}
      data-slot="command-input"
      {...props}
    />
  );
}

function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        "group-data-[size=lg]/command:max-h-[min(25rem,60svh)] group-data-[size=lg]/command:scroll-py-1.5 group-data-[size=lg]/command:px-1.5 group-data-[size=lg]/command:pb-1.5",
        className,
      )}
      data-slot="command-list"
      {...props}
    />
  );
}

function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn(
        "px-3.5 py-3 text-center text-muted-foreground text-sm group-data-[size=lg]/command:py-10",
        className,
      )}
      data-slot="command-empty"
      {...props}
    />
  );
}

function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn(
        "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        "group-data-[size=lg]/command:p-0 group-data-[size=lg]/command:**:[[cmdk-group-heading]]:px-3 group-data-[size=lg]/command:**:[[cmdk-group-heading]]:py-2.5 group-data-[size=lg]/command:**:[[cmdk-group-items]]:grid group-data-[size=lg]/command:**:[[cmdk-group-items]]:grid-cols-1 group-data-[size=lg]/command:**:[[cmdk-group-items]]:gap-1",
        className,
      )}
      data-slot="command-group"
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      className={cn("-mx-1 h-px bg-border", className)}
      data-slot="command-separator"
      {...props}
    />
  );
}

function CommandItem({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:bg-muted data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        // A short list of commands in a menu has the rows of a menu.
        "in-data-[slot=popover-content]:min-h-8 in-data-[slot=popover-content]:rounded-lg",
        "group-data-[size=lg]/command:min-h-10.5 group-data-[size=lg]/command:rounded-lg group-data-[size=lg]/command:px-3 group-data-[size=lg]/command:data-selected:bg-accent group-data-[size=lg]/command:*:[svg]:not-group-data-selected/command-item:text-muted-foreground",
        className,
      )}
      data-slot="command-item"
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[size=lg]/command:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  );
}

/** The keys of a command. */
function CommandShortcut({ keys }: ComponentProps<typeof ShortcutKeys>) {
  return (
    <span className="ml-auto **:data-[slot=kbd]:bg-transparent" data-slot="command-shortcut">
      <ShortcutKeys keys={keys} />
    </span>
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
