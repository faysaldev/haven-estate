"use client";

import { useRef, type ReactNode } from "react";
import styles from "./home.module.css";
import { sharedMotion } from "./motions";
import { useMotion } from "./useMotion";

/** The scroll animations of everything below the hero. Services and listings add their own. */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useMotion(scope, (motion) => {
    const { gsap } = motion;
    const one = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)[0];
    sharedMotion(motion);

    // The two photos open like curtains while the pictures inside drift.
    const categories = one(`.${styles.categories}`);
    gsap.from(categories, {
      clipPath: "inset(18% 0% 18% 45% round 24px)",
      ease: "power2.out",
      scrollTrigger: { trigger: categories, start: "top 92%", end: "top 35%", scrub: 0.7 },
    });
    gsap.fromTo(
      categories,
      { "--shift": "-7%" },
      {
        "--shift": "7%",
        ease: "none",
        scrollTrigger: { trigger: categories, start: "top bottom", end: "bottom top", scrub: true },
      },
    );

    const review = one(`.${styles.review}`);
    gsap.from(review, {
      scale: 0.82,
      y: 90,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: { trigger: review, start: "top 95%", end: "top 52%", scrub: 0.7 },
    });
  });

  return (
    <div ref={scope} className={styles.sheet}>
      {children}
    </div>
  );
}
