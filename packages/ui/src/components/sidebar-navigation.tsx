import { useRender } from "@base-ui/react/use-render";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { CaretIcon } from "./caret-icon";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSubButton,
} from "./sidebar";

type SidebarSectionProps = {
  children: ReactNode;
  /** The title folds the section. */
  isCollapsible?: boolean;
  title: string;
};

type SidebarLinkProps = Omit<
  ComponentProps<typeof SidebarMenuSubButton>,
  "children" | "className"
> & {
  /** What follows the title, such as a total. */
  children?: ReactNode;
  /** Left out of a long list of records, where it would be the same on every row. */
  icon?: LucideIcon;
  isActive?: boolean;
  /** The router link, or a button when the row acts on the page. */
  render: ReactElement;
  title: string;
};

type SidebarBrandProps = {
  icon: ReactNode;
  name: string;
  /** The link to the first page. */
  render: ReactElement;
};

/** The name of the application, at the top of the sidebar. */
export function SidebarBrand({ icon, name, render }: SidebarBrandProps) {
  return useRender({
    props: {
      children: (
        <>
          {icon}
          <span className="truncate">{name}</span>
        </>
      ),
      className:
        "flex h-7 min-w-0 items-center gap-1.5 rounded-lg px-1.5 font-medium text-sm outline-none transition-colors duration-150 hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring/50",
    },
    render,
  });
}

export function SidebarSection({ children, isCollapsible = false, title }: SidebarSectionProps) {
  if (!isCollapsible) {
    return (
      <SidebarGroup className="gap-0.5 p-0">
        <SidebarGroupLabel className="h-7 px-2 text-muted-foreground">{title}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu className="gap-px">{children}</SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <Collapsible defaultOpen>
      <SidebarGroup className="gap-0.5 p-0">
        <SidebarGroupLabel
          className="group/label h-7 w-fit gap-1.5 rounded-lg px-2 text-muted-foreground hover:text-foreground"
          render={<CollapsibleTrigger />}
        >
          {title}
          <CaretIcon className="size-2! group-aria-[expanded=false]/label:-rotate-90" />
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu className="gap-px">{children}</SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

export function SidebarLink({
  children,
  icon: Icon,
  isActive = false,
  render,
  title,
  ...props
}: SidebarLinkProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuSubButton
        aria-current={isActive ? "page" : undefined}
        className="h-7 w-full translate-x-0 gap-1.5 rounded-lg px-2 text-left font-medium text-muted-foreground transition-colors duration-150 data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground data-active:hover:bg-sidebar-accent data-active:hover:text-sidebar-accent-foreground [&>svg]:size-3.5 [&>svg]:text-current"
        isActive={isActive}
        render={render}
        {...props}
      >
        {Icon ? <Icon /> : null}
        <span className="min-w-0 flex-1 truncate">{title}</span>
        {children}
      </SidebarMenuSubButton>
    </SidebarMenuItem>
  );
}
