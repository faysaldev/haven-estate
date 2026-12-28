"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as Trigger } from "gsap/ScrollTrigger";
import type { SplitText as Split } from "gsap/SplitText";

export type Motion = { gsap: typeof Gsap; ScrollTrigger: typeof Trigger; SplitText: typeof Split };

const allowed = "(prefers-reduced-motion: no-preference)";
let library: Promise<Motion> | undefined;

// Loaded after the page is on screen, so the animations never delay the first view.
function load() {
  library ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/SplitText"),
  ]).then(([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap, ScrollTrigger, SplitText };
  });
  library.catch(() => (library = undefined));
  return library;
}

/**
 * Runs scroll animations for the elements inside `scope` and undoes them when it leaves the page.
 * Without JavaScript, or when the visitor prefers less motion, everything simply stays in place.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (motion: Motion) => void,
  ready: unknown = true,
) {
  const latest = useRef(setup);
  useLayoutEffect(() => {
    latest.current = setup;
  });
  // A layout effect cleans up while its elements are still on the page. A plain effect does so
  // after they are gone, when browsers refuse to measure them and the error takes the page down.
  useLayoutEffect(() => {
    const root = scope.current;
    if (!ready || !root) return;
    const preference = window.matchMedia(allowed);
    let active = true;
    let undo = () => {};
    const init = () => {
      if (!preference.matches) return;
      preference.removeEventListener("change", init);
      load().then(
        (motion) => {
          if (!active) return;
          const media = motion.gsap.matchMedia(root);
          media.add(allowed, () => latest.current(motion));
          // Loaded listings and opened questions move everything below them.
          let timer = 0;
          const resized = new ResizeObserver(() => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => motion.ScrollTrigger.refresh(true), 150);
          });
          resized.observe(root);
          undo = () => {
            window.clearTimeout(timer);
            resized.disconnect();
            media.revert();
          };
        },
        () => {},
      );
    };
    // Listen until the first opt-in. GSAP handles later changes and reverts styles.
    preference.addEventListener("change", init);
    init();
    return () => {
      preference.removeEventListener("change", init);
      active = false;
      undo();
    };
  }, [scope, ready]);
}
