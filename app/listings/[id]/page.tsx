import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProperty } from "@/lib/property";
import { siteName } from "@/lib/seo";
import { BreadcrumbJsonLd, PropertyJsonLd } from "@/src/components/SEO/JsonLd";
import PropertyDetail from "@/src/Page/PropertyDetails/PropertyDetailsPage";
import { formatPrice } from "@/src/utils/helpers";

type Props = { params: Promise<{ id: string }> };

// Cut at a word, so search results do not end in half of one.
const shorten = (text: string, max: number) =>
  text.length <= max ? text : text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";

// Social networks want a wide JPEG. Cloudinary can make one from the listing's own photo.
const sharePhoto = (photo: string) =>
  photo.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/, "$1c_fill,g_auto,w_1200,h_630,q_auto,f_jpg/");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = await getProperty(id);
  if (property === null) notFound();
  if (!property) return { title: "Property", robots: { index: false } };

  const { title: name, type, status, location, price, bedrooms, bathrooms, area } = property;
  const title = `${shorten(name, 45)} – ${type[0].toUpperCase() + type.slice(1)} for ${status === "rent" ? "Rent" : "Sale"}`;
  const facts = [
    `${formatPrice(price, status)} in ${location}`,
    bedrooms && `${bedrooms} bed`, bathrooms && `${bathrooms} bath`, `${area.toLocaleString("en-US")} sq ft`,
  ].filter(Boolean).join(", ");
  const description = shorten(`${facts}. ${property.description ?? ""}`.replace(/\s+/g, " ").trim(), 155);
  const photo = property.images?.[0] || property.image;
  const image = photo
    ? { url: sharePhoto(photo), alt: name, ...(photo.includes("res.cloudinary.com") && { width: 1200, height: 630 }) }
    : { url: "/social/property.png", alt: name, width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: `/listings/${id}` },
    openGraph: { title, description, url: `/listings/${id}`, siteName, locale: "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = await getProperty(id);
  if (property === null) notFound();
  return (
    <>
      {property && (
        <>
          <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Properties", path: "/listings" }, { name: property.title, path: `/listings/${id}` }]} />
          <PropertyJsonLd property={property} />
        </>
      )}
      <PropertyDetail initial={property} />
    </>
  );
}
