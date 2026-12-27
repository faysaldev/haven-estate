"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import PropertyCard from "../Property/PropertyCard";
import { useGetFeaturedPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";

import type { Property } from "@/src/utils/properties";
import { CategoryLinks, PropertySearch } from "./Search";
import styles from "./home.module.css";

import { useMotion } from "./useMotion";

export function Featured() {
  const { data, isLoading, isError, refetch, isFetching } = useGetFeaturedPropertiesQuery({});
  const section = useRef<HTMLElement>(null);

  useMotion(
    section,
    ({ gsap }) => {
      const cards = section.current!.querySelectorAll<HTMLElement>(`.${styles.listing}`);
      for (const card of cards) {
        // Measure the actual column after layout, including a two-card last row.
        const column = () =>
          Math.round((card.offsetLeft - card.parentElement!.offsetLeft) / card.offsetWidth);
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "clamp(top 99%)",
            end: "clamp(top 62%)",
            scrub: 0.36,
            invalidateOnRefresh: true,
          },
        });
        timeline.from(
          card,
          { y: () => 38 + column() * 28, opacity: 0.12, ease: "power2.out", duration: 1 },
          0,
        );
        const photo = card.querySelector(`.${styles.photo}`);
        timeline.fromTo(
          photo,
          { clipPath: "inset(0% 0% 32% 0% round 16px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1, ease: "power2.out" },
          0,
        );
      }
    },
    isError ? false : data?.data?.map((p: Property) => p._id).join(","),
  );

  return (
    <section ref={section} className={styles.feature} id="properties">
      <div className={styles.section}>
        <div className={styles.between}>
          <h2>Featured properties</h2>
          <Link href="/listings" className={styles.button}>
            View all properties <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className={styles.searchRow}>
          <PropertySearch />
          <CategoryLinks />
        </div>
        {isLoading ? (
          <p role="status">Loading featured properties…</p>
        ) : isError ? (
          <div className="flex flex-wrap items-center gap-4" role="status">
            Featured properties are unavailable.{" "}
            <button className={styles.lightButton} disabled={isFetching} onClick={() => refetch()}>
              Try again
            </button>
          </div>
        ) : data?.data?.length ? (
          <div className={styles.grid}>
            {data.data.map((p: Property) => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        ) : (
          <p>
            No featured properties right now.{" "}
            <Link className="underline" href="/listings">
              Browse all listings
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
