import { BedDouble, Bath, Maximize, Building2, Eye } from "lucide-react";
import type { Property } from "@/src/utils/properties";

export function PropertyStats({ property: p }: { property: Property }) {
  const stats = [
    { icon: Building2, label: "Property type", value: p.type },
    { icon: Maximize, label: "Sq ft", value: p.area?.toLocaleString("en-US") },
    { icon: BedDouble, label: "Bedrooms", value: p.bedrooms },
    { icon: Bath, label: "Bathrooms", value: p.bathrooms },
  ];
  return (
    <section>
      <h2 className="sr-only">Property overview</h2>
      <dl className="grid grid-cols-2 gap-5 border-b border-haven-navy/15 pb-8 sm:grid-cols-4">
        {stats
          .filter((s) => s.value)
          .map(({ icon: Icon, label, value }) => (
            <div key={label} data-motion="fact" className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-haven-muted">{label}</dt>
              <dd className="text-2xl tracking-tight capitalize">
                <Icon className="mb-3 text-glass-blue" strokeWidth={1.55} />
                {value}
              </dd>
            </div>
          ))}
      </dl>
      {!!p.views && (
        <p className="mt-4 flex items-center gap-2 text-sm text-haven-muted">
          <Eye size={16} />
          {p.views} {p.views === 1 ? "view" : "views"}
        </p>
      )}
    </section>
  );
}
