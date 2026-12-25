type NavigationProgressProps = {
  active: boolean;
};

/** The thin bar at the top of the window while the next page loads. */
export function NavigationProgress({ active }: NavigationProgressProps) {
  return (
    <div
      aria-hidden={active ? undefined : true}
      aria-label="Loading page"
      className="pointer-events-none fixed inset-x-0 top-(--app-banner-height) z-50 h-0.5 overflow-hidden"
      data-slot="navigation-progress"
      data-state={active ? "active" : "inactive"}
      role="progressbar"
    >
      {active ? (
        <div className="h-full w-1/3 animate-navigation-progress bg-primary motion-reduce:w-full" />
      ) : null}
    </div>
  );
}
