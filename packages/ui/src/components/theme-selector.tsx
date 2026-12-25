"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { useBrowserReady } from "../hooks/use-browser-ready";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { ToolbarIconButton } from "./page-toolbar";

const themeOptions = [
  { icon: MonitorIcon, label: "System", value: "system" },
  { icon: SunIcon, label: "Light", value: "light" },
  { icon: MoonIcon, label: "Dark", value: "dark" },
] as const;

export function ThemeSelector() {
  const { setTheme, theme } = useTheme();
  const isBrowserReady = useBrowserReady();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <ToolbarIconButton label="Change theme" type="button" variant="ghost">
            <SunIcon className="dark:hidden" />
            <MoonIcon className="hidden dark:block" />
          </ToolbarIconButton>
        }
      />
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          {themeOptions.map(({ icon: Icon, label, value }) => (
            <DropdownMenuCheckboxItem
              checked={isBrowserReady && theme === value}
              closeOnClick
              key={value}
              onCheckedChange={() => setTheme(value)}
            >
              <Icon />
              {label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
