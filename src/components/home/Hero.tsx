"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Navbar from "../Common/Navbar";
import styles from "./home.module.css";
import { useMotion } from "./useMotion";

export function HavenLetters() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 927 210"
      preserveAspectRatio="none"
      fill="currentColor"
      className="h-full w-full"
    >
      <path d="M0 0h34v88h103V0h34v210h-34v-91H34v91H0Z" />
      <path
        fillRule="evenodd"
        d="M182 210 262 0h39l80 210h-37l-19-53h-88l-19 53Zm66-83h66L281 35Z"
      />
      <path d="M345 0h37l65 173L511 0h36l-81 210h-40Z" />
      <path d="M560 0h153v31H594v57h109v30H594v61h121v31H560Z" />
      <path d="M739 0h36l119 154V0h33v210h-35L772 56v154h-33Z" />
    </svg>
  );
}

// Traced in the photograph's 960 × 540 coordinate system. The lines share the
// photograph's transform and aspect ratio, including when its edges are cropped.
function FacadeLight() {
  return (
    <svg
      viewBox="0 0 960 540"
      preserveAspectRatio="none"
      className={styles.facade}
      aria-hidden="true"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      {[
        "M561 153 L253 247 Q220 256 221 286",
        "M561 153 L760 333",
        "M561 240 L246 315 Q210 324 209 350",
        "M561 240 L763 405",
        "M561 323 L239 382 Q200 391 199 418",
        "M561 323 L768 472",
        "M561 405 L227 453 Q190 461 189 487",
        "M561 153 L565 540",
      ].map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}

export function Hero() {
  const hero = useRef<HTMLElement>(null);

  useMotion(hero, ({ gsap }) => {
    const root = hero.current!;
    // The sheet is a stable measuring point. The hero itself is sticky.
    const sheet = root.nextElementSibling!;
    const mobile = window.matchMedia("(max-width: 760px)");
    // On short screens the hero scrolls normally so visitors can reach its links.
    const media = gsap.matchMedia();
    media.add("(min-height: 620px)", () => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sheet,
          start: 0,
          end: "top top",
          scrub: 0.32,
          invalidateOnRefresh: true,
        },
      });
      timeline
        .to(
          root.querySelector(`.${styles.scene}`),
          {
            scale: () => (mobile.matches ? 1.4 : 1.73),
            yPercent: () => (mobile.matches ? -10 : -14),
            duration: 1,
            ease: "power1.inOut",
          },
          0,
        )
        .to(root.querySelector(`.${styles.scroll}`), { autoAlpha: 0, duration: 0.1 }, 0)
        .to(
          root.querySelectorAll(`.${styles.intro} > *, .${styles.aside} > *`),
          {
            xPercent: (_, el) =>
              mobile.matches ? 0 : el.parentElement.classList.contains(styles.intro) ? -28 : 28,
            y: () => (mobile.matches ? -38 : 0),
            autoAlpha: 0,
            duration: 0.17,
            stagger: 0.012,
          },
          0.025,
        )
        .fromTo(
          root.querySelector(`.${styles.title}`),
          { "--type-scale": 1, "--travel": "0%" },
          {
            "--type-scale": () => (mobile.matches ? 0.86 : 0.76),
            "--travel": () => (mobile.matches ? "115%" : "46%"),
            duration: 0.47,
            ease: "power1.in",
          },
          0,
        )
        .to(
          root.querySelectorAll(`.${styles.sky} path`),
          {
            y: 100,
            duration: 0.39,
            stagger: { each: 0.045, from: "center" },
            ease: "power1.in",
          },
          0,
        )
        .to(root.querySelector(`.${styles.sky}`), { opacity: 0, duration: 0.23 }, 0.26)
        .fromTo(
          root.querySelectorAll(`.${styles.facade} path`),
          { strokeDashoffset: 1 },
          { strokeDashoffset: -1, duration: 0.39, stagger: 0.034, ease: "power1.inOut" },
          0.1,
        )
        .to(root.querySelector(`.${styles.shade}`), { opacity: 0.55, duration: 0.38 }, 0.62);
    });
    return () => media.revert();
  });

  return (
    <>
      <Navbar overlay />
      <section ref={hero} aria-label="Welcome" className={styles.hero}>
        <div className={styles.scene}>
          {/* A phone shows the middle of this wide photo at full height, so it needs more than the screen's width. */}
          <Image
            src="/home/residence.webp"
            alt="Modern white apartment building with glass balconies"
            fill
            preload
            sizes="(max-width: 760px) 200vw, 100vw"
          />
          <FacadeLight />
          <div className={styles.sky}>
            <h1 className={styles.title}>
              <span className="sr-only">Haven Estate – Homes for sale and rent in Bangladesh</span>
              <HavenLetters />
            </h1>
          </div>
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <div className={styles.intro}>
          <Building2 aria-hidden size={32} strokeWidth={1.7} />
          <p>Find a home to buy or rent in Bangladesh, from city apartments to family houses.</p>
          <Link href="/listings" className={styles.lightButton}>
            Explore homes <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className={styles.aside}>
          <p>Local expertise</p>
          <span />
          <p>Talk to an agent about the area, the price, or a time to visit.</p>
          <Link href="/contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
        <a
          href="#overview"
          className={styles.scroll}
          onClick={(e) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            e.preventDefault();
            document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Scroll down <ArrowDown size={15} />
        </a>
      </section>
    </>
  );
}

const stats = [
  { label: "Properties listed", value: 500 },
  { label: "Happy clients", value: 1200 },
  { label: "Expert agents", value: 50 },
  { label: "Property value", value: 2.5, billions: true },
];

const numberFormat = new Intl.NumberFormat("en-US");

function formatStat({ value, billions }: (typeof stats)[number], progress: number) {
  return billions
    ? `$${(progress * value).toFixed(1)}B`
    : numberFormat.format(Math.round(progress * value));
}

export function Stats() {
  const list = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (
      !list.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.IntersectionObserver
    )
      return;
    let frame: number;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 850));
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    observer.observe(list.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={list} id="overview" className={styles.stats}>
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>
            <span className="sr-only">{formatStat(stat, 1)}+</span>
            <span aria-hidden="true">
              {formatStat(stat, progress)}
              <span>+</span>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
