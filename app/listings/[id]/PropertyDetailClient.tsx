"use client";

import { useState } from "react";
import PropertyDetail from "@/src/Page/PropertyDetails/PropertyDetailsPage";
import { PropertyJsonLd, BreadcrumbJsonLd } from "@/src/components/SEO/JsonLd";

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

interface Props {
  propertyId: string;
  initialProperty: PropertyData | null;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export default function PropertyDetailClient({ propertyId, initialProperty }: Props) {
  const [priceValidUntil] = useState(() => new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]);
  const breadcrumbItems = [
    { name: "Home", url: siteUrl },
    { name: "Properties", url: `${siteUrl}/listings` },
    { name: initialProperty?.title || "Property Details", url: `${siteUrl}/listings/${propertyId}` },
  ];

  return (
    <>
      {/* Breadcrumb JSON-LD */}
      <BreadcrumbJsonLd items={breadcrumbItems} />

      {/* Property JSON-LD - Only render if we have property data */}
      {initialProperty && (
        <PropertyJsonLd
          name={initialProperty.title}
          description={initialProperty.description || ""}
          url={`${siteUrl}/listings/${propertyId}`}
          image={initialProperty.images || initialProperty.image || ""}
          price={initialProperty.price}
          priceValidUntil={priceValidUntil}
          status={initialProperty.status}
          propertyType={initialProperty.type}
          address={{
            addressLocality: initialProperty.location,
          }}
          numberOfBedrooms={initialProperty.bedrooms}
          numberOfBathrooms={initialProperty.bathrooms}
          floorSize={{
            value: initialProperty.area,
            unitCode: "FTK",
          }}
          features={initialProperty.features}
        />
      )}

      <PropertyDetail />
    </>
  );
}
