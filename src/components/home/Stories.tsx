"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { categories } from "./categories";
import styles from "./home.module.css";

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
        className="border-0 bg-haven-navy px-0 pb-0 pt-4 text-white sm:max-w-4xl"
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
          <iframe
            title={title}
            src={`https://www.youtube.com/embed/${id}`}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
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
                <Image src={item.image} fill sizes="(max-width: 700px) 80vw, 34vw" alt="" />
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
    video: "qTQF9q21kOw",
    action: "Take a virtual tour",
    body: "Take a closer look at the building and its surroundings. When you’re ready, open a listing to request a private viewing.",
  },
  {
    title: "Get to know",
    emphasis: "the neighborhood.",
    photo: "/home/land.webp",
    video: "aerial",
    action: "Watch aerial footage",
    body: "See how homes connect to nearby streets and green spaces. Ask an agent about travel times, schools and the daily commute.",
  },
  {
    title: "Find the right space",
    emphasis: "with a local agent.",
    photo: "/home/condo.webp",
    video: "BU_s5NhMLvc",
    action: "Meet Haven Estate",
    body: "Tell us where you want to live and what you’d like to spend. We’ll help you compare the options and plan your next viewing.",
  },
];

export function Services() {
  const [index, setIndex] = useState(0);
  const item = services[index];
  return (
    <section id="services" className={styles.section}>
      <div className={styles.between}>
        <h2>
          {item.title} <span>{item.emphasis}</span>
        </h2>
        <span className={styles.label}>Our services</span>
      </div>
      <div className={styles.showcase}>
        <Image key={item.photo} src={item.photo} alt="" fill sizes="94vw" />
        <Film id={item.video} title={item.action} />
      </div>
      <div className={styles.track}>
        <div style={{ transform: `translateX(${index * 100}%)` }} />
      </div>
      <div className={styles.between}>
        <p aria-live="polite">{item.body}</p>
        <Pager
          subject="service"
          step={(d) => setIndex((index + d + services.length) % services.length)}
        />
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
