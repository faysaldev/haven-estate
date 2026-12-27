import { useSyncExternalStore } from "react";

const key = "haven-sidebar-collapsed";
const listeners = new Set<() => void>();
// Used when the browser blocks storage. The choice then lasts until the page is reloaded.
let fallback = false;

function read() {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return fallback;
  }
}
function save(collapsed: boolean) {
  fallback = collapsed;
  try {
    localStorage.setItem(key, collapsed ? "1" : "0");
  } catch {}
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Whether the sidebar shows only icons. Remembered in this browser, and the same in every open tab. */
export const useCollapsed = () => [useSyncExternalStore(subscribe, read, () => false), save] as const;
