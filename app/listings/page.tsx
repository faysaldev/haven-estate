import type { Metadata } from "next";
import { getListings } from "@/lib/property";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/src/components/SEO/JsonLd";
import PropertyListing from "@/src/Page/Listings/PropertyListing";

export const metadata: Metadata = pageMeta({
  title: "Property for Sale & Rent in Bangladesh",
  description: "Browse houses, apartments, condos and land for sale or rent in Bangladesh. Filter by location, price and property type, then schedule a viewing online.",
  path: "/listings", image: "listings", alt: "Haven Estate property listings",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ListingsPage({ searchParams }: Props) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Properties", path: "/listings" }]} />
      <PropertyListing initial={await getListings(await searchParams)} />
    </>
  );
}
