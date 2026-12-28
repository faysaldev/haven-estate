"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ScrollTrigger as Trigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { YouTube } from "../Common/YouTube";
import { categories } from "./categories";
import styles from "./home.module.css";
import { useMotion } from "./useMotion";

function Pager({ subject, step }: { subject: string; step: (delta: number) => void }) {
  return (
    <div className={styles.pager}>
      <button aria-label={`Previous ${subject}`} onClick={() => step(-1)}>
        <ArrowLeft size={20} />
      </button>
      <button aria-label={`Next ${subject}`} onClick={() => step(1)}>
        <ArrowRight size={20} />
      </button>
    </div>
  );
}

function Film({ id, title }: { id: string; title: string }) {
  return (
    <Dialog>
      <DialogTrigger className={styles.film}>
        <Play size={15} fill="currentColor" />
        {title}
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="border-0 bg-haven-navy px-0 pb-0 pt-4 text-white sm:max-w-[min(56rem,calc((100dvh-7rem)*16/9))]"
      >
        <DialogTitle className="pl-5 pr-14">{title}</DialogTitle>
        <DialogClose
          aria-label="Close video"
          className="absolute right-2 top-1.5 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2"
        >
          <X size={20} />
        </DialogClose>
        {id === "aerial" ? (
          <video
            controls
            playsInline
            autoPlay
            muted
            loop
            className="aspect-video w-full"
            src="/bg_video.mp4"
          />
        ) : (
          <YouTube id={id} title={title} />
        )}
      </DialogContent>
    </Dialog>
  );
}

export function AboutHomes() {
  const [index, setIndex] = useState(0);
  return (
    <section className={styles.section} aria-label="About Haven Estate">
      <div className={styles.between}>
        <span className={styles.label}>About us</span>
        <Pager
          subject="property type"
          step={(d) => setIndex((index + d + categories.length) % categories.length)}
        />
      </div>
      <div className={styles.about}>
        <div>
          <h2>
            We help you find a place that fits <span>the way you live.</span>
          </h2>
          <p>
            Compare homes across Bangladesh, speak directly with an agent and arrange a visit on
            your schedule.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className={styles.button} href="/about">
              About Haven <ArrowUpRight size={17} />
            </Link>
            <Film id="BU_s5NhMLvc" title="Our story" />
          </div>
        </div>
        <div aria-live="polite" className={styles.categories}>
          {[index, (index + 1) % categories.length].map((i) => {
            const item = categories[i];
            return (
              <Link
                key={item.type}
                className={styles.category}
                href={`/listings?type=${item.type}`}
              >
                <Image src={item.image} fill sizes="(max-width: 700px) 80vw, 34vw" alt={item.alt} />
                <span>{item.name}</span>
                <p>{item.caption}</p>
                <ArrowUpRight />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Explore a property",
    emphasis: "before you visit.",
    photo: "/home/tower.webp",
    alt: "Tall residential tower against a blue sky",
    video: "qTQF9q21kOw",
    action: "Take a virtual tour",
    body: "Take a closer look at the building and its surroundings. When you’re ready, open a listing to request a private viewing.",
  },
  {
    title: "Get to know",
    emphasis: "the neighborhood.",
    photo: "/home/land.webp",
    alt: "Green plot of land beside a river, with the city behind it",
    video: "aerial",
    action: "Watch aerial footage",
    body: "See how homes connect to nearby streets and green spaces. Ask an agent about travel times, schools and the daily commute.",
  },
  {
    title: "Find the right space",
    emphasis: "with a local agent.",
    photo: "/home/condo.webp",
    alt: "Sunlit living room overlooking the city",
    video: "BU_s5NhMLvc",
    action: "Meet Haven Estate",
    body: "Tell us where you want to live and what you’d like to spend. We’ll help you compare the options and plan your next viewing.",
  },
];

export function Services() {
  const [index, setIndex] = useState(0);
  const section = useRef<HTMLElement>(null);
  const scroll = useRef<Trigger>(null);
  const item = services[index];

  useMotion(section, ({ gsap }) => {
    const root = section.current!;
    const showcase = root.querySelector<HTMLElement>(`.${styles.showcase}`)!;
    gsap.fromTo(
      showcase,
      { clipPath: "inset(10% 12% 10% 12% round 48px)", "--zoom": 1.24 },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        "--zoom": 1,
        ease: "power1.out",
        scrollTrigger: { trigger: root, start: "top 76%", end: "top top", scrub: 0.35 },
      },
    );

    // Keep the ordinary carousel for short screens. A single continuous
    // timeline controls both the photo wipes and the blue position marker.
    const media = gsap.matchMedia();
    media.add("(min-height: 710px), (min-height: 640px) and (min-width: 761px)", () => {
      root.dataset.guided = "";
      const images = showcase.querySelectorAll("img");
      const marker = root.querySelector(`.${styles.track} div`);
      let current = -1;
      const sync = ({ progress }: Trigger) => {
        const next = Math.round(progress * (services.length - 1));
        if (current !== next) {
          current = next;
          setIndex(next);
        }
      };
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: sync,
          onRefresh: sync,
        },
      });
      timeline.fromTo(
        marker,
        { xPercent: 0 },
        { xPercent: 100 * (images.length - 1), duration: images.length - 1 },
        0,
      );
      images.forEach((photo, i) => {
        if (!i) return;
        timeline.fromTo(
          photo,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power1.inOut" },
          i - 0.75,
        );
      });
      scroll.current = timeline.scrollTrigger!;
      return () => {
        scroll.current = null;
        delete root.dataset.guided;
      };
    });
    return () => media.revert();
  });

  const step = (delta: number) => {
    const next = (index + delta + services.length) % services.length;
    if (!scroll.current) return setIndex(next);
    const { start, end } = scroll.current;
    const position = Math.max(0.06, Math.min(0.94, next / (services.length - 1)));
    window.scrollTo({ top: start + position * (end - start), behavior: "smooth" });
  };

  return (
    <section ref={section} id="services" className={`${styles.section} ${styles.services}`}>
      <div className={styles.stage}>
        <div className={styles.between}>
          <h2 data-live className={styles.serviceCopy}>
            {services.map(({ title, emphasis }, i) => (
              <span key={title} aria-hidden={i !== index}>
                {title} <span>{emphasis}</span>
              </span>
            ))}
          </h2>
          <span className={styles.label}>Our services</span>
        </div>
        <div className={styles.showcase}>
          {services.map(({ photo, alt }, i) => (
            <Image
              key={photo}
              src={photo}
              alt={i === index ? alt : ""}
              data-shown={i <= index}
              fill
              loading="eager"
              fetchPriority="low"
              sizes="94vw"
            />
          ))}
          <Film id={item.video} title={item.action} />
        </div>
        <div className={styles.track}>
          <div style={{ "--position": `${index * 100}%` } as React.CSSProperties} />
        </div>
        <div className={styles.between}>
          <p aria-live="polite" className={styles.serviceCopy}>
            {services.map(({ title, body }, i) => (
              <span key={title} aria-hidden={i !== index}>
                {body}
              </span>
            ))}
          </p>
          <Pager subject="service" step={step} />
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    quote:
      "Haven Estate made my dream of owning a home come true. Their team was professional, responsive, and made the entire process seamless. I couldn't be happier with my new property!",
    name: "Sarah Johnson",
    role: "Homeowner",
    rating: 5,
  },
  {
    quote:
      "As an investor, I appreciate the transparency and detailed information provided by Haven Estate. Their properties have consistently delivered strong returns.",
    name: "Michael Chen",
    role: "Real Estate Investor",
    rating: 5,
  },
  {
    quote:
      "The customer service at Haven Estate is exceptional. They went above and beyond to ensure I found the perfect property that met all my requirements.",
    name: "David Williams",
    role: "Property Owner",
    rating: 5,
  },
  {
    quote:
      "From the initial consultation to the final paperwork, Haven Estate provided a stress-free experience. I highly recommend their services to anyone looking for quality properties.",
    name: "Emma Thompson",
    role: "New Homeowner",
    rating: 5,
  },
] as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = TESTIMONIALS[index];

  useEffect(() => {
    if (paused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const select = (i: number) => {
    setPaused(true);
    setIndex((i + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  return (
    <section className={styles.section} aria-label="Client testimonials">
      <div className={styles.between}>
        <div>
          <h2>Stories from our clients</h2>
          <Film id="8Io_q6Bgijg" title="Watch a client story" />
        </div>
        <div className="flex items-center gap-2">
          <button
            className={styles.pause}
            aria-label={paused ? "Resume testimonials" : "Pause testimonials"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <Pager subject="testimonial" step={(d) => select(index + d)} />
        </div>
      </div>
      <div className={styles.review}>
        <div
          className="flex justify-center gap-1 text-glass-blue"
          aria-label={`${item.rating} stars`}
        >
          {Array.from({ length: item.rating }, (_, i) => (
            <Star key={i} size={18} fill="currentColor" />
          ))}
        </div>
        <blockquote aria-live={paused ? "polite" : "off"} key={item.name}>
          “{item.quote}”
        </blockquote>
        <div className="flex justify-center gap-1">
          {TESTIMONIALS.map(({ name }, i) => (
            <button
              aria-label={`Show testimonial from ${name}`}
              aria-pressed={i === index}
              key={name}
              onClick={() => select(i)}
            >
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </button>
          ))}
        </div>
        <p>
          <strong>{item.name}</strong> · {item.role}
        </p>
      </div>
    </section>
  );
}
