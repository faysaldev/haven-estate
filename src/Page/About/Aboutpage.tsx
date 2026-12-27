"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import PublicPage from "@/src/components/Common/PublicPage";
import { Stats } from "@/src/components/home/Hero";
import styles from "@/src/components/home/home.module.css";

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
  return (
    <PublicPage overlay>
      <section className="relative isolate flex min-h-[min(78svh,850px)] items-end overflow-hidden bg-haven-deep pt-40 pb-16 text-white lg:pb-24">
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
            About <br />
            Haven Estate
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-snug text-balance sm:text-xl">
            We help people across Bangladesh find a home to buy or rent, from the first search to
            the day they move in.
          </p>
          <a href="#mission" className={styles.lightButton + " mt-8"}>
            Our story <ArrowDown size={17} />
          </a>
        </div>
      </section>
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
            We start with the details that shape your day. How far is work? Where will the children
            play? Our agents help you compare neighborhoods, understand prices and visit the places
            you like.
          </p>
          <Link href="/contact" className={styles.button}>
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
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
        <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {milestones.map((m) => (
            <li key={m.year} className="border-t border-haven-navy/20 pt-5">
              <p className="text-4xl tracking-tighter text-haven-deep md:text-5xl">{m.year}</p>
              <h3 className="mt-5 text-xl">{m.title}</h3>
              <p className="text-base text-haven-muted">{m.description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.section + " grid gap-8 md:grid-cols-[2fr_3fr]"}>
        <h2>What we stand for</h2>
        <div className="divide-y divide-haven-navy/15">
          {values.map(([name, body]) => (
            <div key={name} className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[1fr_2fr]">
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
            <article key={member.name}>
              <Portrait member={member} />
              <h3 className="mt-5 text-2xl tracking-tight">{member.name}</h3>
              <p className="mt-1 text-haven-deep">{member.role}</p>
              <p className="mt-2 text-base text-haven-muted">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.cta + " !mb-16"}>
        <Image src="/home/house.webp" fill alt="Modern hillside house with a pool at dusk" sizes="94vw" />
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
    </PublicPage>
  );
}
