import { useSyncExternalStore } from "react";

function subscribe() {
  return () => undefined;
}

function getSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function useBrowserReady() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
