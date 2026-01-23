import { Metadata } from "next";
import SuspenseWrapper from "./SuspenseWrapper";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Property Listings | Houses, Apartments & Land for Sale & Rent",
  description:
    "Browse our extensive collection of premium properties in Bangladesh. Find houses, apartments, condos, and land for sale or rent. Filter by location, price, and property type.",
  keywords: [
    "property listings Bangladesh",
    "houses for sale",
    "apartments for rent",
    "condos Bangladesh",
    "land for sale",
    "Dhaka properties",
    "real estate listings",
  ],
  openGraph: {
    title: "Property Listings | Haven Estates",
    description:
      "Explore premium properties for sale and rent. Houses, apartments, condos, and land in Bangladesh's best locations.",
    url: `${siteUrl}/listings`,
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-listings.jpg`,
        width: 1200,
        height: 630,
        alt: "Haven Estates Property Listings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Property Listings | Haven Estates",
    description:
      "Explore premium properties for sale and rent in Bangladesh.",
    images: [`${siteUrl}/og-listings.jpg`],
  },
  alternates: {
    canonical: `${siteUrl}/listings`,
  },
};

export default function ListingsPage() {
  return <SuspenseWrapper />;
}
