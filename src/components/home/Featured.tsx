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

  // Each card starts a little lower than the one before it, and they line up as they arrive.
  useMotion(
    section,
    ({ gsap }) => {
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.listing}`);
      const columns = window.innerWidth > 1100 ? 3 : window.innerWidth > 760 ? 2 : 1;
      cards.forEach((card, i) =>
        gsap.from(card, {
          y: 90 + (i % columns) * 80, rotate: columns > 1 ? 2.5 : 0, opacity: 0, ease: "power2.out",
          scrollTrigger: { trigger: card.parentElement, start: () => `top+=${card.offsetTop - card.parentElement!.offsetTop} 100%`, end: "+=42%", scrub: 0.7 },
        }),
      );
    },
    data?.data?.length,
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
