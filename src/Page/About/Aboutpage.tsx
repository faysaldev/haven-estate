"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import PublicPage from "@/src/components/Common/PublicPage";
import { Stats } from "@/src/components/home/Hero";
import styles from "@/src/components/home/home.module.css";
import { lineUp } from "@/src/components/home/motions";
import { useMotion } from "@/src/components/home/useMotion";

const team = [
  {
    name: "Faysal Mridha",
    role: "CEO & Founder",
    image: "https://i.ibb.co.com/6cjxd4mG/Pictures.jpg",
    bio: "Visionary leader with 15+ years in real estate",
  },
  {
    name: "Michael Chen",
    role: "Director of Sales",
    image:
      "https://i.ibb.co.com/yFvsb29R/Men-s-Camp-Collar-Casualshort-Sleeve-Shirt-1-8dfdcc55-bb0e-4c10-8c84-ae9664709c98.png",
    bio: "Expert negotiator with exceptional market insights",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Operations",
    image: "https://i.ibb.co.com/h1mZwVHz/Whats-App-Image-2025-09-05-at-10-24-44-AM.jpg",
    bio: "Streamlining processes for seamless transactions",
  },
];

const milestones = [
  { year: "2009", title: "Founded", description: "Edison Group established" },
  { year: "2015", title: "Real Estate", description: "Entered property market" },
  { year: "2018", title: "500 Properties", description: "Major milestone reached" },
  { year: "2024", title: "Industry Leader", description: "Recognized excellence" },
];

const values = [
  ["Integrity", "We explain the price, the terms and what’s included before you decide."],
  [
    "Excellence",
    "From your first visit to support after purchase, you can turn to the same team with questions.",
  ],
  [
    "Innovation",
    "Search by neighborhood, compare properties and schedule a visit from your phone.",
  ],
];

function Portrait({ member }: { member: (typeof team)[number] }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={
        failed
          ? "grid size-20 place-items-center rounded-full bg-haven-mist text-2xl tracking-tight text-haven-deep"
          : "relative aspect-[4/3] overflow-hidden rounded-3xl bg-haven-mist"
      }
    >
      {failed ? (
        member.name
          .split(" ")
          .map((word) => word[0])
          .join("")
      ) : (
        <Image
          fill
          src={member.image}
          sizes="(max-width:640px) 90vw, 30vw"
          alt={member.name}
          className="object-cover object-[50%_30%]"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function About() {
  const page = useRef<HTMLDivElement>(null);

  useMotion(page, (motion) => {
    const { gsap } = motion;
    const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-motion="${name}"]`);

    // The hero stays in place while the page slides over it, and its title makes way to both sides.
    const [hero] = all("hero");
    gsap
      .timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          start: 0,
          end: () => hero.offsetHeight,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      .to(hero.querySelector("img"), { scale: 1.4, transformOrigin: "80% 60%" }, 0)
      .to(
        all("title-start"),
        { x: () => -0.04 * window.innerWidth, autoAlpha: 0, duration: 0.7 },
        0,
      )
      .to(all("title-end"), { x: () => 0.12 * window.innerWidth }, 0)
      .to(all("hero-text"), { y: -50, autoAlpha: 0, duration: 0.4 }, 0);

    // A front door that opens into the living room.
    const [door] = all("door");
    gsap.fromTo(
      door,
      { clipPath: "inset(12% 32% 0% 32% round 240px 240px 0px 0px)", "--zoom": 1.35 },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px 24px 24px 24px)",
        "--zoom": 1,
        ease: "power1.inOut",
        scrollTrigger: { trigger: door, start: "top 85%", end: "center 52%", scrub: 0.7 },
      },
    );

    // One line runs through the years, and each year appears when the line reaches it.
    const years = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: all("years")[0], start: "top 85%", end: "bottom 62%", scrub: 0.6 },
    });
    all("year").forEach((year) => {
      years.from(year.querySelector("span"), { scaleX: 0, duration: 1 });
      years.from(
        [...year.children].slice(1),
        { y: 40, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power2.out" },
        "<0.1",
      );
    });

    // What we stand for, standing up.
    for (const value of all("value")) {
      gsap.from(value, {
        rotateX: -70,
        opacity: 0,
        transformPerspective: 1400,
        transformOrigin: "0% 100%",
        ease: "power2.out",
        scrollTrigger: { trigger: value, start: "top 96%", end: "top 66%", scrub: 0.6 },
      });
    }

    lineUp(motion, all("member"), window.innerWidth >= 640 ? 3 : 1);
  });

  return (
    <PublicPage overlay>
      <div ref={page}>
        <section
          data-motion="hero"
          className="sticky top-0 isolate flex min-h-[min(78svh,850px)] items-end overflow-hidden bg-haven-deep pt-40 pb-16 text-white lg:pb-24"
        >
          <Image
            alt="Apartment building with planted wooden balconies"
            src="/home/balconies.webp"
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover object-[55%_50%]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-haven-navy/75 via-haven-deep/25 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-haven-navy/60 via-haven-navy/25 to-haven-navy/60 sm:via-transparent sm:to-haven-navy/45" />
          <div className="haven-wrap">
            <h1 className="haven-title">
              <span data-motion="title-start" className="block">
                About
              </span>{" "}
              <span data-motion="title-end" className="block w-fit">
                Haven Estate
              </span>
            </h1>
            <div data-motion="hero-text">
              <p className="mt-6 max-w-sm text-lg leading-snug text-balance sm:text-xl">
                We help people across Bangladesh find a home to buy or rent, from the first search
                to the day they move in.
              </p>
              <a href="#mission" className={styles.lightButton + " mt-8"}>
                Our story <ArrowDown size={17} />
              </a>
            </div>
          </div>
        </section>
        <div className={styles.sheet}>
          <Stats />
          <section
            id="mission"
            className={styles.section + " grid items-center gap-10 md:grid-cols-2 md:gap-[7vw]"}
          >
            <div>
              <span className={styles.label}>Our mission</span>
              <h2 className="mt-7">
                Make it easier to find a home <span>that fits your life.</span>
              </h2>
              <p className="my-7 max-w-lg text-haven-muted">
                We start with the details that shape your day. How far is work? Where will the
                children play? Our agents help you compare neighborhoods, understand prices and
                visit the places you like.
              </p>
              <Link href="/contact" className={styles.button}>
                Get in touch <ArrowUpRight size={18} />
              </Link>
            </div>
            <div
              data-motion="door"
              className={styles.frame + " relative aspect-[5/4] overflow-hidden rounded-3xl"}
            >
              <Image
                src="/home/condo.webp"
                alt="Sunlit living room overlooking the city"
                fill
                sizes="(max-width:768px) 92vw, 45vw"
                className="object-cover"
              />
            </div>
          </section>
          <section className={styles.section}>
            <h2>Our journey</h2>
            <ol
              data-motion="years"
              className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4"
            >
              {milestones.map((m) => (
                <li
                  key={m.year}
                  data-motion="year"
                  className="relative border-t border-haven-navy/20 pt-5"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -top-0.5 h-[3px] origin-left bg-glass-blue"
                  />
                  <p className="text-4xl tracking-tighter text-haven-deep md:text-5xl">{m.year}</p>
                  <h3 className="mt-5 text-xl">{m.title}</h3>
                  <p className="text-base text-haven-muted">{m.description}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className={styles.section + " grid gap-8 md:grid-cols-[2fr_3fr]"}>
            <h2 className="self-start md:sticky md:top-28">What we stand for</h2>
            <div className="divide-y divide-haven-navy/15">
              {values.map(([name, body]) => (
                <div
                  key={name}
                  data-motion="value"
                  className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[1fr_2fr]"
                >
                  <h3 className="text-2xl tracking-tight">{name}</h3>
                  <p className="text-haven-muted">{body}</p>
                </div>
              ))}
            </div>
          </section>
          <section className={styles.section}>
            <h2>Meet the team</h2>
            <div className="mt-9 grid gap-8 sm:grid-cols-3">
              {team.map((member) => (
                <article key={member.name} data-motion="member">
                  <Portrait member={member} />
                  <h3 className="mt-5 text-2xl tracking-tight">{member.name}</h3>
                  <p className="mt-1 text-haven-deep">{member.role}</p>
                  <p className="mt-2 text-base text-haven-muted">{member.bio}</p>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.cta + " !mb-16"}>
            <Image
              src="/home/house.webp"
              fill
              alt="Modern hillside house with a pool at dusk"
              sizes="94vw"
            />
            <h2>Find your next home</h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/listings" className={styles.lightButton}>
                Browse properties <ArrowUpRight size={16} />
              </Link>
              <Link href="/contact" className={styles.button}>
                Contact us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </PublicPage>
  );
}
