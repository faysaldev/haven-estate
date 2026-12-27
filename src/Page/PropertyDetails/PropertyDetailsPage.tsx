"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PropertyDetailSkeleton } from "@/src/components/Property/PropertySkeletons";
import { Loading } from "@/src/components/ui/skeleton";
import PublicPage from "@/src/components/Common/PublicPage";
import { PropertyImageGallery } from "@/src/components/property-details/PropertyImageGallery";
import { PropertyHeader } from "@/src/components/property-details/PropertyHeader";
import { PropertyStats } from "@/src/components/property-details/PropertyStats";
import { PropertyDescription } from "@/src/components/property-details/PropertyDescription";
import { PropertyFeatures } from "@/src/components/property-details/PropertyFeatures";
import { PropertyAgentCard } from "@/src/components/property-details/PropertyAgentCard";
import { useGetSinglePropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";
import type { Property } from "@/src/utils/properties";
import { reveal, revealIcon } from "@/src/components/home/motions";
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
      const { gsap } = motion;
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
      // Animate only the image plane. The dialog, swipe surface, arrows and
      // counter stay put even while the selected image changes.
      for (const photo of all("[data-motion=gallery]")) {
        gsap.fromTo(
          photo,
          { "--zoom": 1, "--drift": "0%" },
          {
            "--zoom": 1.21,
            "--drift": "7%",
            ease: "none",
            scrollTrigger: { trigger: photo, start: "top 30%", end: "bottom top", scrub: 0.35 },
          },
        );
      }
      for (const strip of all("[data-motion=thumbs]")) {
        reveal(motion, strip, "top 85%").from(strip.querySelectorAll("img"), {
          scale: 1.35,
          opacity: 0.45,
          stagger: 0.045,
        });
      }
      for (const item of all("[data-motion=fact], [data-motion=feature]")) {
        revealIcon(motion, item, item.offsetLeft > item.parentElement!.offsetLeft ? 0.12 : 0);
      }
      for (const heading of all("[data-motion=details] section > h2:not(.sr-only)")) {
        reveal(motion, heading).from(heading, { y: 32, opacity: 0.15 });
      }
      for (const text of all("[data-motion=details] section > h2 + p")) {
        reveal(motion, text, "top 74%").from(text, { y: 24, opacity: 0.45 });
      }
      // Animate the contents, leaving the sticky column and all action targets fixed.
      for (const panel of all("[data-motion=details] aside")) {
        const timeline = reveal(motion, panel, "top 69%");
        timeline.from(panel, { backgroundColor: "transparent" });
        const identity = panel.querySelector('[aria-hidden="true"]');
        if (identity) timeline.from(identity, { scale: 0.5, opacity: 0.2 }, 0);
      }
    },
    (property &&
      [
        property._id,
        property.images?.length,
        property.features?.length,
        property.type,
        property.bedrooms,
        property.bathrooms,
        property.agent?.name,
      ].join(":")) ||
      false,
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
            <Loading><PropertyDetailSkeleton /></Loading>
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
            <div
              data-motion="details"
              className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(335px,31%)] lg:gap-x-[6vw]"
            >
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
