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

export function Hero() {
  const hero = useRef<HTMLElement>(null);

  // The hero stays in place while the page slides over it. Meanwhile the camera moves up to the
  // building, the name goes down behind its roof and the text makes way to both sides.
  useMotion(hero, ({ gsap }) => {
    const part = (name: string) => `.${name}`;
    const desktop = window.matchMedia("(min-width: 761px)").matches;
    const letters = gsap.utils.toArray<SVGPathElement>(`${part(styles.sky)} path`);
    gsap
      .timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: { start: 0, end: () => hero.current!.offsetHeight, scrub: 0.6, invalidateOnRefresh: true },
      })
      .to(part(styles.scene), { scale: 1.7, yPercent: -7 }, 0)
      .to(letters, { y: (i) => [70, 125, 190, 125, 70][i], duration: 0.6 }, 0)
      .to(part(styles.intro), { ...(desktop ? { xPercent: -45 } : { y: -70 }), autoAlpha: 0, duration: 0.45 }, 0.05)
      .to(part(styles.aside), { xPercent: 45, autoAlpha: 0, duration: 0.45 }, 0.05)
      .to(part(styles.scroll), { autoAlpha: 0, duration: 0.15 }, 0);
  });

  return (
    <>
      <Navbar overlay />
      <section ref={hero} aria-label="Welcome" className={styles.hero}>
        <div className={styles.scene}>
          {/* A phone shows the middle of this wide photo at full height, so it needs more than the screen's width. */}
          <Image src="/home/residence.webp" alt="Modern white apartment building with glass balconies" fill preload sizes="(max-width: 760px) 200vw, 100vw" />
          <div className={styles.sky}>
            <h1 className={styles.title}>
              <span className="sr-only">Haven Estate – Homes for sale and rent in Bangladesh</span>
              <HavenLetters />
            </h1>
          </div>
        </div>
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
