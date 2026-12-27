import type { Property } from "@/src/utils/properties";
export function PropertyDescription({ property }: { property: Property }) {
  return (
    <section>
      <h2>About this property</h2>
      <p className="mt-5 max-w-prose leading-relaxed whitespace-pre-line text-haven-muted wrap-anywhere">
        {property.description}
      </p>
    </section>
  );
}
