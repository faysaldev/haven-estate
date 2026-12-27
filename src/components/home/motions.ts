import styles from "./home.module.css";
import type { Motion } from "./useMotion";

const find = ({ gsap }: Motion, selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** What every public page shares: headings, questions, the closing banner and the footer name. */
export function sharedMotion(motion: Motion, landing = false) {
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
          ...(landing ? { yPercent: 45 } : {}),
          opacity: 0.12,
          stagger: 0.1,
          ease: landing ? "power1.out" : "none",
          scrollTrigger: {
            trigger: heading,
            start: "clamp(top 90%)",
            end: "clamp(top 58%)",
            scrub: 0.5,
          },
        }),
    });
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

/** Each item starts a little lower than the one before it, and they line up as they arrive. */
export function lineUp({ gsap }: Motion, items: HTMLElement[], columns: number) {
  items.forEach((item, i) =>
    gsap.from(item, {
      y: 90 + (i % columns) * 80,
      rotate: columns > 1 ? 2.5 : 0,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item.parentElement,
        start: () => `top+=${item.offsetTop - item.parentElement!.offsetTop} 100%`,
        end: "+=42%",
        scrub: 0.7,
      },
    }),
  );
}

/** Line icons draw themselves once they are on screen, like the house in the opening animation. */
export function drawIcons(motion: Motion, selector: string) {
  const { gsap, ScrollTrigger } = motion;
  const icons = find(motion, selector);
  const lines = (list: Element[]) => list.flatMap((icon) => [...icon.children]);
  lines(icons).forEach((line) => line.setAttribute("pathLength", "1"));
  gsap.set(lines(icons), { strokeDasharray: 1, strokeDashoffset: 1 });
  ScrollTrigger.batch(icons, {
    start: "clamp(top 92%)",
    once: true,
    onEnter: (shown) =>
      shown.forEach((icon, i) =>
        gsap.to([...icon.children], {
          strokeDashoffset: 0,
          duration: 0.8,
          delay: i * 0.12,
          stagger: 0.1,
          ease: "power2.inOut",
          clearProps: "strokeDasharray,strokeDashoffset",
        }),
      ),
  });
}
