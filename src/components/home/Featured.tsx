"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import PropertyCard from "../Property/PropertyCard";
import { useGetFeaturedPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";

import type { Property } from "@/src/utils/properties";
import { CategoryLinks, PropertySearch } from "./Search";
import { PropertyCardsSkeleton } from "@/src/components/Property/PropertySkeletons";
import { Loading } from "@/src/components/ui/skeleton";
import styles from "./home.module.css";

import { listingMotion } from "./motions";
import { useMotion } from "./useMotion";

export function Featured() {
  const { data, isLoading, isError, refetch, isFetching } = useGetFeaturedPropertiesQuery({});
  const section = useRef<HTMLElement>(null);

  useMotion(
    section,
    listingMotion,
    isError ? false : data?.data?.map((p: Property) => p._id).join(",") || false,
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
          <Loading className={styles.grid}><PropertyCardsSkeleton /></Loading>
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
