"use client";

import { ArrowUpRight, Bath, BedDouble, Eye, Heart, MapPin, Maximize } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { useGetFeaturedPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";
import { formatPrice } from "@/src/utils/helpers";
import type { Property } from "@/src/utils/properties";
import { CategoryLinks, PropertySearch } from "./Search";
import styles from "./home.module.css";

function subscribe(notify: () => void) {
  window.addEventListener("storage",notify);
  return () => window.removeEventListener("storage",notify);
}

function Listing({ property }: { property: Property }) {
  const key = "haven:favorite:"+property._id;
  const saved = useSyncExternalStore(subscribe, () => {
    try {return localStorage.getItem(key)==="true";} catch {return false;}
  }, () => false);
  const link = `/listings/${property._id}`;
  return (
    <article className={styles.listing}>
      <Link href={link} aria-label={`View details for ${property.title}`}>
        <div className={styles.photo}>
          <Image fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 31vw" src={property.images?.[0] || property.image || "/cta.jpg"} alt="" />
          <span>For {property.status}</span>
        </div>
        <div className={styles.details}>
          <p className="capitalize">{property.type}</p>
          <div className="flex flex-wrap justify-between gap-2">
            <h3>{property.title}</h3>
            <strong>{formatPrice(property.price,property.status)}</strong>
          </div>
          <p className="flex items-center gap-1"><MapPin size={15} />{property.location}</p>
          <div className={styles.specs}>
            {!!property.bedrooms && <span><BedDouble aria-label="Bedrooms" /> {property.bedrooms}</span>}
            {!!property.bathrooms && <span><Bath aria-label="Bathrooms" /> {property.bathrooms}</span>}
            <span><Maximize aria-hidden /> {property.area.toLocaleString()} sq ft</span>
            {!!property.views && <span><Eye aria-label="Views" /> {property.views}</span>}
          </div>
          {!!property.features?.length && <p className="truncate">{property.features.slice(0,3).join(" · ")}</p>}
        </div>
        <span className={styles.detailLink}>View details <ArrowUpRight size={18} /></span>
      </Link>
      <button type="button" aria-pressed={saved} aria-label={`Save ${property.title} on this device`} onClick={()=>{
        if (saved) localStorage.removeItem(key);
        else localStorage.setItem(key,"true");
        window.dispatchEvent(new Event("storage"));
      }}><Heart size={19} fill={saved ? "currentColor" : "none"} /></button>
    </article>
  );
}

export function Featured() {
  const {data, isLoading, isError, refetch, isFetching} = useGetFeaturedPropertiesQuery({});
  return (
    <section className={styles.feature} id="properties">
      <div className={styles.section}>
        <div className={styles.between}>
          <h2>Featured properties</h2>
          <Link href="/listings" className={styles.button}>View all properties <ArrowUpRight size={17} /></Link>
        </div>
        <div className={styles.searchRow}>
          <PropertySearch />
          <CategoryLinks />
        </div>
        {isLoading ? <p role="status">Loading featured properties…</p> :
          isError ? <div className="flex flex-wrap items-center gap-4" role="status">Featured properties are unavailable. <button className={styles.lightButton} disabled={isFetching} onClick={()=>refetch()}>Try again</button></div> :
          data?.data?.length ? <div className={styles.grid}>
            {data.data.map((p:Property)=><Listing key={p._id} property={p} />)}
          </div> : <p>No featured properties right now. <Link className="underline" href="/listings">Browse all listings</Link></p>}
      </div>
    </section>
  );
}
