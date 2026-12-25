import {
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useIsMobile } from "../../hooks/use-mobile";
import { cn } from "../../lib/utils";

const SIDEBAR_COOKIE_NAME = "sidebar_state";

const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

const SIDEBAR_KEYBOARD_SHORTCUT = "b";

const SIDEBAR_WIDTH = "16rem";

const SIDEBAR_WIDTH_ICON = "3rem";

type SidebarContextValue = {
  isMobile: boolean;
  mobileBreakpoint: 768 | 1024;
  mobileCloseLabel: string;
  mobileDescription: string;
  mobileTitle: string;
  open: boolean;
  openMobile: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  setOpenMobile: (open: boolean) => void;
  showMobileClose: boolean;
  state: "collapsed" | "expanded";
  toggleSidebar: () => void;
};

type SidebarProviderProps = ComponentProps<"div"> & {
  children?: ReactNode;
  defaultOpen?: boolean;
  mobileBreakpoint?: 768 | 1024;
  mobileCloseLabel?: string;
  mobileDescription?: string;
  mobileTitle?: string;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  showMobileClose?: boolean;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = use(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

export function SidebarProvider({
  children,
  className,
  defaultOpen = true,
  mobileBreakpoint = 768,
  mobileCloseLabel = "Close navigation",
  mobileDescription = "Displays the mobile sidebar.",
  mobileTitle = "Sidebar",
  onOpenChange,
  open: controlledOpen,
  showMobileClose = false,
  style,
  ...props
}: SidebarProviderProps) {
  const isMobile = useIsMobile(mobileBreakpoint);
  const [openMobile, setOpenMobile] = useState(false);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;

  const setOpen = useCallback(
    (value: boolean | ((currentOpen: boolean) => boolean)) => {
      const nextOpen = typeof value === "function" ? value(open) : value;

      if (onOpenChange) {
        onOpenChange(nextOpen);
      } else {
        setUncontrolledOpen(nextOpen);
      }

      document.cookie = `${SIDEBAR_COOKIE_NAME}=${nextOpen}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [onOpenChange, open],
  );

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((currentOpen) => !currentOpen);
      return;
    }

    setOpen((currentOpen) => !currentOpen);
  }, [isMobile, setOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  const state = open ? "expanded" : "collapsed";
  const contextValue = useMemo<SidebarContextValue>(
    () => ({
      isMobile,
      mobileBreakpoint,
      mobileCloseLabel,
      mobileDescription,
      mobileTitle,
      open,
      openMobile,
      setOpen,
      setOpenMobile,
      showMobileClose,
      state,
      toggleSidebar,
    }),
    [
      isMobile,
      mobileBreakpoint,
      mobileCloseLabel,
      mobileDescription,
      mobileTitle,
      open,
      openMobile,
      setOpen,
      showMobileClose,
      state,
      toggleSidebar,
    ],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={cn(
          "group/sidebar-wrapper flex min-h-(--app-viewport-height) w-full has-data-[variant=inset]:bg-sidebar",
          className,
        )}
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}
