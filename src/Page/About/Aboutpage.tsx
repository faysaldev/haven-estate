"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import PublicPage from "@/src/components/Common/PublicPage";
import { Stats } from "@/src/components/home/Hero";
import styles from "@/src/components/home/home.module.css";
import { reveal } from "@/src/components/home/motions";
import { useMotion } from "@/src/components/home/useMotion";

const team = [
  {
    name: "Faysal Mridha",
    role: "CEO & Founder",
    image: "/team/faysal-mridha.webp",
    bio: "Visionary leader with 15+ years in real estate",
  },
  {
    name: "Michael Chen",
    role: "Director of Sales",
    image: "/team/michael-chen.webp",
    bio: "Expert negotiator with exceptional market insights",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Operations",
    image: "/team/emily-rodriguez.webp",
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

export default function About() {
  const page = useRef<HTMLDivElement>(null);

  useMotion(page, (motion) => {
    const { gsap } = motion;
    const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-motion="${name}"]`);

    const [hero] = all("hero");
    const [titleStart] = all("title-start");
    const lift = () => -titleStart.offsetHeight * 1.2;
    const media = gsap.matchMedia();
    media.add("(min-height: 720px)", () => {
      // Measure against the moving sheet, not the sticky hero.
      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: hero.nextElementSibling,
            start: 0,
            end: "top top",
            scrub: 0.32,
            invalidateOnRefresh: true,
          },
        })
        .to(hero.querySelector("img"), { scale: 1.48, transformOrigin: "78% 42%" }, 0)
        .to(titleStart, { xPercent: -4, y: lift, opacity: 0, duration: 0.48 }, 0)
        .to(all("title-end"), { xPercent: 9, y: lift, opacity: 0, duration: 0.66 }, 0)
        .to(all("hero-text"), { y: -48, autoAlpha: 0, duration: 0.24 }, 0);
    });

    const [mission] = all("mission");
    reveal(motion, mission, "top 57%")
      .from(mission.querySelector("p"), { y: 32, opacity: 0.25 })
      .from(mission.querySelector("a"), { y: 22, opacity: 0.25 }, 0.12);

    // A front door that opens into the living room.
    const [door] = all("door");
    gsap.fromTo(
      door,
      { clipPath: "inset(12% 32% 0% 32% round 240px 240px 0px 0px)", "--zoom": 1.35 },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px 24px 24px 24px)",
        "--zoom": 1,
        ease: "power1.inOut",
        scrollTrigger: { trigger: door, start: "top 85%", end: "center 52%", scrub: 0.4 },
      },
    );

    // One line runs through the years, and each year appears when the line reaches it.
    const years = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: all("years")[0], start: "top 85%", end: "bottom 62%", scrub: 0.4 },
    });
    all("year").forEach((year) => {
      years.from(year.querySelector("span"), { scaleX: 0, duration: 1 });
      years.from(
        [...year.children].slice(1),
        { y: 40, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power2.out" },
        "<0.1",
      );
    });

    for (const value of all("value")) {
      gsap.from(value, {
        rotateX: 30,
        y: 32,
        opacity: 0,
        transformPerspective: 1400,
        transformOrigin: "50% 100%",
        ease: "power2.out",
        scrollTrigger: { trigger: value, start: "top 96%", end: "top 66%", scrub: 0.4 },
      });
    }

    for (const member of all("member")) {
      const portrait = member.firstElementChild!;
      reveal(motion, portrait, "top 50%")
        .fromTo(
          portrait,
          { clipPath: "inset(0% 0% 34% 0% round 48px)" },
          { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1 },
          0,
        )
        .from(portrait.querySelector("img"), { scale: 1.22, duration: 1 }, 0);
      const name = member.querySelector("h3")!;
      reveal(motion, name, "top 78%").from(member.querySelectorAll("h3, p"), {
        y: 22,
        opacity: 0.25,
        stagger: 0.08,
      });
    }
    return () => media.revert();
  });

  return (
    <PublicPage overlay>
      <div ref={page}>
        <section
          data-motion="hero"
          className={
            styles.aboutHero +
            " relative isolate flex min-h-[min(78svh,850px)] items-end overflow-hidden bg-haven-deep pt-40 pb-16 text-white lg:pb-24"
          }
        >
          <Image
            alt="Apartment building with planted wooden balconies"
            src="/home/balconies.webp"
            fill
            preload
            sizes="(max-width: 760px) 180svh, (max-width: 1440px) 140vw, 100vw"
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
            <div data-motion="mission">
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
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-haven-mist">
                    <Image
                      fill
                      src={member.image}
                      sizes="(max-width:640px) 90vw, 30vw"
                      alt={`${member.name}, ${member.role} at Haven Estate`}
                      className="object-cover"
                    />
                  </div>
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
