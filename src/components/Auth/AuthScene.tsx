"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BrandLogo, HavenLetters } from "../Common/BrandLogo";
import styles from "./auth.module.css";

const scenes = [
  {
    photo: "residence",
    alt: "White apartment building with glass balconies",
    title: "Your next home",
    line: "starts here.",
  },
  {
    photo: "condo",
    alt: "Sunlit living room overlooking the city",
    title: "Room to make",
    line: "it your own.",
  },
  {
    photo: "house",
    alt: "Hillside house and pool at dusk",
    title: "A little closer",
    line: "to nature.",
  },
];

export default function AuthScene() {
  // No automatic rotation while people enter credentials.
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  const step = (direction: number) =>
    setIndex((i) => (i + direction + scenes.length) % scenes.length);

  return (
    <aside aria-label="Homes at Haven Estate" className={styles.scene}>
      <div className={styles.backdrop}>
        {scenes.map(({ photo, alt }, i) => (
          <div
            key={photo}
            aria-hidden={index !== i}
            className={i === 0 ? styles.residence : styles.photo}
          >
            <Image
              fill
              src={`/home/${photo}.webp`}
              alt={alt}
              sizes={i === 0 ? "(max-width: 900px) 100vw, 80vw" : "50vw"}
              preload={i === 0}
              className={i === 0 ? "object-fill" : "object-cover"}
            />
            {i === 0 && (
              <div className={styles.sky}>
                <div>
                  <HavenLetters />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className={styles.masthead}>
        <Link href="/">
          <BrandLogo inverted className={styles.brand} />
        </Link>
        <Link className={styles.browse} href="/listings">
          Browse properties <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className={styles.caption}>
        <div aria-live="polite" aria-atomic="true">
          <p key={scene.photo}>
            {scene.title}
            <br />
            {scene.line}
          </p>
        </div>
        <div className={styles.controls}>
          <span aria-hidden="true" className={styles.track}>
            <span style={{ transform: `translateX(${index * 100}%)` }} />
          </span>
          <button aria-label="Previous home photo" onClick={() => step(-1)}>
            <ArrowLeft size={19} />
          </button>
          <button aria-label="Next home photo" onClick={() => step(1)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </aside>
  );
}
