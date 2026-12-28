import styles from "./home.module.css";
import type { Motion } from "./useMotion";

const find = ({ gsap }: Motion, selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** Keep natural negative starts for items already in view on initial load. */
export function reveal({ gsap }: Motion, trigger: Element, end = "top 64%") {
  return gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: { trigger, start: "top 98%", end: `clamp(${end})`, scrub: 0.35 },
  });
}

/** What every public page shares: headings, questions, the closing banner and the footer name. */
export function sharedMotion(motion: Motion) {
  const { gsap, SplitText } = motion;

  // Headings fill in word by word, at reading speed.
  for (const heading of find(
    motion,
    `:is(.${styles.section}, .${styles.cta}) h2:not([data-live])`,
  )) {
    SplitText.create(heading, {
      type: "words",
      onSplit: ({ words }) =>
        gsap.from(words, {
          yPercent: 45,
          opacity: 0.12,
          stagger: 0.1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: heading,
            start: "clamp(top 90%)",
            end: "clamp(top 58%)",
            scrub: 0.5,
          },
        }),
    });
  }

  for (const stats of find(motion, `.${styles.stats}`)) {
    reveal(motion, stats, "top 70%")
      .from(stats.querySelectorAll("dd"), { yPercent: 52, opacity: 0.1, stagger: 0.09 }, 0)
      .from(stats.querySelectorAll("dt"), { y: 16, opacity: 0, stagger: 0.09 }, 0.14);
  }

  for (const row of find(motion, "details")) {
    gsap.from(row, {
      y: 70,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: { trigger: row, start: "clamp(top 100%)", end: "clamp(top 76%)", scrub: 0.6 },
    });
  }

  // The last invitation widens to fill the page.
  for (const cta of find(motion, `.${styles.cta}`)) {
    reveal(motion, cta, "center 65%").from(cta.querySelectorAll("a"), {
      y: 30,
      opacity: 0.25,
      stagger: 0.08,
    });
    gsap.fromTo(
      cta,
      { clipPath: "inset(14% 17% 14% 17% round 48px)", "--zoom": 1.35 },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        "--zoom": 1,
        ease: "none",
        scrollTrigger: { trigger: cta, start: "top 95%", end: "center 55%", scrub: 0.6 },
      },
    );
  }

  for (const column of find(motion, `.${styles.columns} > div`)) {
    reveal(motion, column, "top 78%").from(column.children, {
      y: 25,
      opacity: 0.05,
      stagger: 0.07,
    });
  }

  for (const signature of find(motion, `.${styles.signature}`)) {
    gsap.from(signature.querySelectorAll("path"), {
      y: 230,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: signature,
        start: "clamp(top 98%)",
        end: "clamp(bottom 88%)",
        scrub: 0.8,
      },
    });
  }
}

/** Use the rendered column so this also works after rotation or switching to list view. */
export function listingMotion(motion: Motion) {
  for (const card of find(motion, `.${styles.listing}`)) {
    const column = () => {
      // A filter change can detach this card before GSAP reverts its timeline.
      const grid = card.parentElement;
      if (!grid || !card.offsetWidth) return 0;
      return Math.round((card.offsetLeft - grid.offsetLeft) / card.offsetWidth);
    };
    const timeline = motion.gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 99%",
        end: "clamp(top 65%)",
        scrub: 0.36,
        invalidateOnRefresh: true,
      },
    });
    timeline.from(
      card,
      { y: () => 38 + column() * 28, opacity: 0.15, ease: "power2.out", duration: 1 },
      0,
    );
    const photo = card.querySelector(`.${styles.photo}`);
    timeline.fromTo(
      photo,
      { clipPath: "inset(0% 0% 32% 0% round 16px)", "--zoom": 1.14 },
      { clipPath: "inset(0% 0% 0% 0% round 16px)", "--zoom": 1, duration: 1, ease: "power2.out" },
      0,
    );
  }
}

/** Draw a line icon in sync with its label, including on reverse scroll. */
export function revealIcon(motion: Motion, item: HTMLElement, delay = 0) {
  const timeline = reveal(motion, item, "top 74%");
  timeline.from(item, { y: 26, opacity: 0.25, duration: 0.6 }, delay);
  const lines = item.querySelectorAll<SVGGeometryElement>("svg:first-child > *");
  if (lines.length) {
    // Count every line as one unit long, so nothing has to be measured.
    lines.forEach((line) => line.setAttribute("pathLength", "1"));
    timeline.fromTo(
      lines,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.75, ease: "power1.inOut" },
      delay,
    );
  }
}
