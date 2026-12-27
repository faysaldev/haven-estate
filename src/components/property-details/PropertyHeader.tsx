import { MapPin, TrendingUp } from "lucide-react";
import type { Property } from "@/src/utils/properties";
import { AvailabilityBadge } from "../Property/AvailabilityBadge";
import { Favorite } from "../Property/PropertyCard";

export function PropertyHeader({ property: p }: { property: Property }) {
  return (
    <div className="mb-7 mt-3 flex flex-wrap items-end justify-between gap-5">
      <div className="min-w-0 flex-1 basis-3/5">
        <h1 data-motion="property-title" className="text-[clamp(2.1rem,4vw,5rem)] leading-[1.04] tracking-[-.055em] wrap-anywhere">
          {p.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-haven-muted">
          <span className="flex min-w-0 items-center gap-2 wrap-anywhere">
            <MapPin className="shrink-0 text-glass-blue" size={18} />
            {p.location}
          </span>
          <span className="rounded-full bg-haven-mist px-3 py-1 text-sm text-haven-deep">
            For {p.status}
          </span>
          {p.availability && p.availability !== "available" && <AvailabilityBadge value={p.availability} />}
          {(p.views ?? 0) > 100 && (
            <span className="inline-flex items-center gap-1">
              <TrendingUp size={18} /> Popular
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-5 max-sm:w-full max-sm:justify-between">
        <div className="sm:text-right">
          <p className="text-[clamp(1.75rem,2.5vw,3.5rem)] leading-tight tracking-[-.045em] text-haven-navy">
            ${p.price.toLocaleString("en-US")}
            {p.status === "rent" && <span className="text-base tracking-normal"> /month</span>}
          </p>
          {p.status === "sale" && p.area > 0 && (
            <p className="text-sm text-haven-muted">
              ${Math.round(p.price / p.area).toLocaleString("en-US")} per sq ft
            </p>
          )}
        </div>
        <Favorite property={p} className="haven-choice size-12 shrink-0 !p-0" />
      </div>
    </div>
  );
}
