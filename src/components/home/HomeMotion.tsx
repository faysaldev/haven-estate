"use client";

import { useRef, type ReactNode } from "react";
import styles from "./home.module.css";
import { useMotion } from "./useMotion";

/** The scroll animations of everything below the hero. Services and listings add their own. */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useMotion(scope, ({ gsap, SplitText }) => {
    const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
    const one = (selector: string) => all(selector)[0];

    // Headings fill in word by word, at reading speed.
    for (const heading of all("h2:not([data-live])")) {
      SplitText.create(heading, {
        type: "words",
        onSplit: ({ words }) =>
          gsap.from(words, {
            opacity: 0.12, stagger: 0.1, ease: "none",
            scrollTrigger: { trigger: heading, start: "clamp(top 90%)", end: "clamp(top 58%)", scrub: 0.5 },
          }),
      });
    }

    // The two photos open like curtains while the pictures inside drift.
    const categories = one(`.${styles.categories}`);
    gsap.from(categories, {
      clipPath: "inset(18% 0% 18% 45% round 24px)", ease: "power2.out",
      scrollTrigger: { trigger: categories, start: "top 92%", end: "top 35%", scrub: 0.7 },
    });
    gsap.fromTo(categories, { "--shift": "-7%" }, {
      "--shift": "7%", ease: "none",
      scrollTrigger: { trigger: categories, start: "top bottom", end: "bottom top", scrub: true },
    });

    const review = one(`.${styles.review}`);
    gsap.from(review, {
      scale: 0.82, y: 90, opacity: 0, ease: "power2.out",
      scrollTrigger: { trigger: review, start: "top 95%", end: "top 52%", scrub: 0.7 },
    });

    for (const row of all("details")) {
      gsap.from(row, {
        y: 70, opacity: 0, ease: "power2.out",
        scrollTrigger: { trigger: row, start: "clamp(top 100%)", end: "clamp(top 76%)", scrub: 0.6 },
      });
    }

    // The last invitation widens to fill the page.
    const cta = one(`.${styles.cta}`);
    gsap.fromTo(cta, { clipPath: "inset(14% 17% 14% 17% round 48px)", "--zoom": 1.35 }, {
      clipPath: "inset(0% 0% 0% 0% round 24px)", "--zoom": 1, ease: "none",
      scrollTrigger: { trigger: cta, start: "top 95%", end: "center 55%", scrub: 0.6 },
    });

    // HAVEN went down behind the roof at the top, and comes back up here.
    const signature = one(`.${styles.signature}`);
    gsap.from(signature.querySelectorAll("path"), {
      y: 230, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: signature, start: "clamp(top 98%)", end: "clamp(bottom 88%)", scrub: 0.8 },
    });
  });

  return (
    <div ref={scope} className={styles.sheet}>
      {children}
    </div>
  );
}
