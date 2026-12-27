import { Check } from "lucide-react";
import type { Property } from "@/src/utils/properties";
export function PropertyFeatures({ property }: { property: Property }) {
  if (!property.features?.length) return null;
  return (
    <section className="border-t border-haven-navy/15 pt-9">
      <h2>
        Features &amp; amenities <span>({property.features.length})</span>
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {property.features.map((feature, i) => (
          <li key={i} data-motion="feature" className="flex items-center gap-3 wrap-anywhere">
            <Check className="shrink-0 text-glass-blue" size={19} />
            {feature}
          </li>
        ))}
      </ul>
    </section>
  );
}
