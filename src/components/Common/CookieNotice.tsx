"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Button } from "@/src/components/ui/button";

type Choice = "all" | "essential";
const key = "haven-cookies";
const changed = "haven-cookies-change";
let unsaved: Choice | null = null; // Used when the browser blocks storage.

function read(): Choice | null {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "all" || saved === "essential") return saved;
  } catch { /* storage disabled */ }
  return unsaved;
}
export function setCookieChoice(choice: Choice | null) {
  unsaved = choice;
  try {
    if (choice) localStorage.setItem(key, choice);
    else localStorage.removeItem(key);
  } catch { /* storage disabled */ }
  window.dispatchEvent(new Event(changed));
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(changed, notify);
  };
}
/** Undefined while the server renders, null until the visitor has chosen. */
export const useCookieChoice = () => useSyncExternalStore<Choice | null | undefined>(subscribe, read, () => undefined);

export default function CookieNotice() {
  if (useCookieChoice() !== null) return null;
  return (
    <section
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-40 rounded-3xl border border-haven-navy/10 bg-white p-5 text-haven-navy shadow-lg sm:left-auto sm:max-w-sm print:hidden"
    >
      <h2 className="text-lg font-semibold tracking-tight">Your cookie choice</h2>
      <p className="mt-2 text-sm leading-relaxed text-haven-muted">
        We use one essential cookie to keep you signed in. We do not track you. Our videos come from YouTube, which may
        set its own cookies if you allow it.{" "}
        <Link href="/privacy-policy" className="text-haven-deep underline underline-offset-4">Privacy Policy</Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={() => setCookieChoice("essential")}>Only essential</Button>
        <Button onClick={() => setCookieChoice("all")}>Accept all</Button>
      </div>
    </section>
  );
}

export function CookieSettings() {
  return <button type="button" className="cursor-pointer" onClick={() => setCookieChoice(null)}>Cookie settings</button>;
}
