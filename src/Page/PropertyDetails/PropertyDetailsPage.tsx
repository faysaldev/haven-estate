"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import PublicPage from "@/src/components/Common/PublicPage";
import { PropertyImageGallery } from "@/src/components/property-details/PropertyImageGallery";
import { PropertyHeader } from "@/src/components/property-details/PropertyHeader";
import { PropertyStats } from "@/src/components/property-details/PropertyStats";
import { PropertyDescription } from "@/src/components/property-details/PropertyDescription";
import { PropertyFeatures } from "@/src/components/property-details/PropertyFeatures";
import { PropertyAgentCard } from "@/src/components/property-details/PropertyAgentCard";
import { useGetSinglePropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";
import type { Property } from "@/src/utils/properties";
import { drawIcons } from "@/src/components/home/motions";
import { useMotion } from "@/src/components/home/useMotion";
import styles from "@/src/components/home/home.module.css";

export default function PropertyDetail({ initial }: { initial?: Property }) {
  const { id } = useParams<{ id: string }>();
  const { currentData, isFetching, isError, refetch } = useGetSinglePropertiesQuery(id);
  // Shown at once from the server, then kept up to date from here.
  const property: Property | undefined = currentData ?? (isError ? undefined : initial);
  const page = useRef<HTMLDivElement>(null);

  useMotion(
    page,
    (motion) => {
      const { gsap, ScrollTrigger } = motion;
      // Scrolling walks you further into the photo.
      for (const photo of gsap.utils.toArray<HTMLElement>("[data-motion=gallery]"))
        gsap.fromTo(photo, { "--zoom": 1 }, {
          "--zoom": 1.25, ease: "none",
          scrollTrigger: { trigger: photo, start: "top 35%", end: "bottom top", scrub: 0.6 },
        });
      drawIcons(motion, "[data-motion=fact] svg, [data-motion=feature] svg");
      // The list of features is ticked off one by one.
      const features = gsap.utils.toArray<HTMLElement>("[data-motion=feature]");
      gsap.set(features, { x: -20, opacity: 0 });
      ScrollTrigger.batch(features, {
        start: "clamp(top 92%)",
        once: true,
        onEnter: (batch) => gsap.to(batch, { x: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: "power2.out" }),
      });
    },
    property?._id,
  );

  return (
    <PublicPage>
      <div ref={page} className="haven-wrap pb-16">
        <Link
          href="/listings"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-haven-deep hover:underline"
        >
          <ArrowLeft size={17} />
          Back to listings
        </Link>
        {!property ? (
          isFetching ? (
            <div className="haven-empty" role="status">
              <Loader2 className="motion-safe:animate-spin" />
              Loading property…
            </div>
          ) : (
            <div className="haven-empty" role="alert">
              <h1 className="text-4xl">Property unavailable</h1>
              <p>Check the link or browse other properties.</p>
              {isError && (
                <button className={styles.button} onClick={() => refetch()}>
                  Try again
                </button>
              )}
            </div>
          )
        ) : (
          <>
            <PropertyHeader property={property} />
            <PropertyImageGallery key={id} property={property} />
            <div className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(335px,31%)] lg:gap-x-[6vw]">
              <PropertyStats property={property} />
              <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:row-span-3">
                <PropertyAgentCard property={property} />
              </div>
              <PropertyDescription property={property} />
              <PropertyFeatures property={property} />
            </div>
          </>
        )}
      </div>
    </PublicPage>
  );
}
