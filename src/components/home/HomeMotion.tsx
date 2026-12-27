"use client";

import { useRef, type ReactNode } from "react";
import styles from "./home.module.css";
import { reveal, sharedMotion } from "./motions";
import { useMotion } from "./useMotion";

/** Use stable containers as triggers so a moving child never changes its own scroll range. */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useMotion(scope, (motion) => {
    const { gsap } = motion;
    const root = scope.current!;
    const find = (name: string) => root.querySelector<HTMLElement>(`.${name}`)!;
    sharedMotion(motion);

    // The copy and the two panes move independently. Animate the container so
    // the same effects apply when a visitor changes the property type.
    const about = find(styles.about);
    const categories = find(styles.categories);
    reveal(motion, about.firstElementChild!, "top 56%").from(
      about.querySelectorAll(":scope > div:first-child > :not(h2)"),
      { y: 40, opacity: 0, stagger: 0.14 },
    );
    reveal(motion, categories, "top 43%")
      .fromTo(
        categories,
        { clipPath: "inset(12% 0% 12% 36% round 48px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1,
        },
        0,
      )
      .fromTo(categories, { "--offset": "20%" }, { "--offset": "0%", duration: 1 }, 0);
    gsap.fromTo(
      categories,
      { "--shift": "-7%" },
      {
        "--shift": "7%",
        ease: "none",
        scrollTrigger: { trigger: categories, start: "top bottom", end: "bottom top", scrub: true },
      },
    );

    const search = find(styles.searchRow);
    reveal(motion, search, "top 73%")
      .from(search, { y: 24, opacity: 0.4 }, 0)
      .from(search.querySelectorAll("a"), { y: 26, opacity: 0.1, stagger: 0.08 }, 0.05);

    const review = find(styles.review);
    reveal(motion, review, "top 49%")
      .from(review, { scale: 0.94, y: 55, opacity: 0.15, duration: 0.6 }, 0)
      .from(
        review.querySelectorAll("svg"),
        { y: 18, rotate: -48, scale: 0.4, stagger: 0.055 },
        0.1,
      );
    const people = review.querySelectorAll("button");
    reveal(motion, people[0].parentElement!, "top 80%").from(people, {
      y: 20,
      opacity: 0,
      stagger: 0.07,
    });
  });

  return (
    <div ref={scope} className={styles.sheet}>
      {children}
    </div>
  );
}
