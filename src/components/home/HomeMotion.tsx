"use client";

import { useRef, type ReactNode } from "react";
import styles from "./home.module.css";
import { sharedMotion } from "./motions";
import { useMotion } from "./useMotion";

/** Use stable containers as triggers so a moving child never changes its own scroll range. */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useMotion(scope, (motion) => {
    const { gsap } = motion;
    const root = scope.current!;
    const find = (name: string) => root.querySelector<HTMLElement>(`.${name}`)!;
    const reveal = (trigger: Element, end = "top 64%") =>
      gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger, start: "clamp(top 98%)", end: `clamp(${end})`, scrub: 0.35 },
      });
    sharedMotion(motion, true);

    const stats = find(styles.stats);
    reveal(stats, "top 70%")
      .from(stats.querySelectorAll("dd"), { yPercent: 52, opacity: 0.1, stagger: 0.09 }, 0)
      .from(stats.querySelectorAll("dt"), { y: 16, opacity: 0, stagger: 0.09 }, 0.14);

    // The copy and the two panes move independently. Animate the container so
    // the same effects apply when a visitor changes the property type.
    const about = find(styles.about);
    const categories = find(styles.categories);
    reveal(about.firstElementChild!, "top 56%").from(
      about.querySelectorAll(":scope > div:first-child > :not(h2)"),
      { y: 40, opacity: 0, stagger: 0.14 },
    );
    reveal(categories, "top 43%")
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
    reveal(search, "top 73%")
      .from(search, { y: 24, opacity: 0.4 }, 0)
      .from(search.querySelectorAll("a"), { y: 26, opacity: 0.1, stagger: 0.08 }, 0.05);

    const review = find(styles.review);
    reveal(review, "top 49%")
      .from(review, { scale: 0.94, y: 55, opacity: 0.15, duration: 0.6 }, 0)
      .from(
        review.querySelectorAll("svg"),
        { y: 18, rotate: -48, scale: 0.4, stagger: 0.055 },
        0.1,
      );
    const people = review.querySelectorAll("button");
    reveal(people[0].parentElement!, "top 80%").from(people, { y: 20, opacity: 0, stagger: 0.07 });

    const cta = find(styles.cta);
    reveal(cta, "center 65%").from(cta.querySelector("a"), { y: 30, opacity: 0.25 });
    const columns = find(styles.columns);
    for (const column of columns.children) {
      reveal(column, "top 78%").from(column.children, { y: 25, opacity: 0.05, stagger: 0.07 });
    }
  });

  return (
    <div ref={scope} className={styles.sheet}>
      {children}
    </div>
  );
}
