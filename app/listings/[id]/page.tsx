import { apiBase } from "@/lib/session";
import { Metadata } from "next";
import PropertyDetailClient from "./PropertyDetailClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

interface PropertyData {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: string;
  status: "sale" | "rent";
  bedrooms?: number;
  bathrooms?: number;
  area: number;
  features?: string[];
  images?: string[];
  image?: string;
}

async function getProperty(id: string): Promise<PropertyData | null> {
  try {
    if (!/^[a-f0-9]{24}$/i.test(id)) return null;
    const url = new URL(`properties/${id}?countView=false`, apiBase());
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data?.data || null;
  } catch {
    return null;
  }
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested property could not be found.",
    };
  }

  const photo = property.images?.[0] || property.image;
  const imageUrl = photo || `${siteUrl}/social/property.png`;
  const statusText = property.status === "rent" ? "For Rent" : "For Sale";
  const priceText = property.status === "rent"
    ? `$${property.price.toLocaleString()}/month`
    : `$${property.price.toLocaleString()}`;

  const title = `${property.title} | ${statusText} - ${priceText}`;
  const description = property.description?.slice(0, 160) ||
    `${property.type} ${statusText.toLowerCase()} in ${property.location}. ${property.bedrooms || 0} bedrooms, ${property.bathrooms || 0} bathrooms, ${property.area.toLocaleString()} sq ft.`;

  return {
    title,
    description,
    keywords: [
      property.type,
      property.location,
      statusText.toLowerCase(),
      "property",
      "real estate",
      ...(property.features || []),
    ],
    openGraph: {
      title,
      description,
      url: `${siteUrl}/listings/${id}`,
      type: "website",
      images: [
        {
          url: imageUrl,
          ...(!photo && { width: 1200, height: 630 }),
          alt: property.title,
        },
      ],
      locale: "en_US",
      siteName: "Haven Estate",
    },
    twitter: {
      card: "summary_large_image",
      title: property.title,
      description,
      images: [imageUrl],
    },
    alternates: {
      canonical: `${siteUrl}/listings/${id}`,
    },
    other: {
      "property:price:amount": property.price.toString(),
      "property:price:currency": "USD",
      "property:type": property.type,
      "property:location": property.location,
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = await getProperty(id);

  return <PropertyDetailClient propertyId={id} initialProperty={property} />;
}
