"use client";

import { ArrowUpRight, Bath, BedDouble, Eye, Heart, MapPin, Maximize } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { formatPrice } from "@/src/utils/helpers";
import { availabilityLabels, type Property } from "@/src/utils/properties";
import styles from "../home/home.module.css";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("haven-favorites-change", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("haven-favorites-change", notify);
  };
}

export default function PropertyCard({ property }: { property: Property }) {
  const link = `/listings/${property._id}`;
  const photo = property.images?.[0] || property.image;
  const [failedImage, setFailedImage] = useState<string>();
  return (
    <article className={styles.listing}>
      <Link href={link} aria-label={`View details for ${property.title}`}>
        <div className={styles.photo}>
          {photo && photo !== failedImage ? (
            <Image
              fill
              sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 33vw"
              src={photo}
              onError={() => setFailedImage(photo)}
              alt={`${property.title}, ${property.type} in ${property.location}`}
            />
          ) : (
            <p>Photo unavailable</p>
          )}
          <span>
            {property.availability && property.availability !== "available"
              ? availabilityLabels[property.availability]
              : "For " + property.status}
          </span>
        </div>
        <div className={styles.details}>
          <p className="capitalize">{property.type}</p>
          <div className="flex flex-wrap justify-between gap-2">
            <h3>{property.title}</h3>
            <strong>{formatPrice(property.price, property.status)}</strong>
          </div>
          <p className="flex items-center gap-1">
            <MapPin size={15} className="shrink-0" />
            {property.location}
          </p>
          <div className={styles.specs}>
            {!!property.bedrooms && (
              <span>
                <BedDouble aria-label="Bedrooms" /> {property.bedrooms}
              </span>
            )}
            {!!property.bathrooms && (
              <span>
                <Bath aria-label="Bathrooms" /> {property.bathrooms}
              </span>
            )}
            <span>
              <Maximize aria-hidden /> {property.area.toLocaleString("en-US")} sq ft
            </span>
            {!!property.views && (
              <span>
                <Eye aria-label="Views" /> {property.views}
              </span>
            )}
          </div>
          {!!property.features?.length && (
            <p className="truncate">
              {property.features.slice(0, 3).join(" · ")}
              {property.features.length > 3 && " +" + (property.features.length - 3)}
            </p>
          )}
        </div>
        <span className={styles.detailLink}>
          View details <ArrowUpRight size={18} />
        </span>
      </Link>
      <Favorite property={property} />
    </article>
  );
}

export function Favorite({ property, className }: { property: Property; className?: string }) {
  const key = "haven:favorite:" + property._id;
  const saved = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key) === "true";
      } catch {
        return false;
      }
    },
    () => false,
  );
  return (
    <button
      className={className}
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${property.title} on this device`}
      onClick={() => {
        try {
          if (saved) localStorage.removeItem(key);
          else localStorage.setItem(key, "true");
          window.dispatchEvent(new Event("haven-favorites-change"));
        } catch {
          toast.error("Couldn’t update saved properties. Check your browser’s storage settings.");
        }
      }}
    >
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
