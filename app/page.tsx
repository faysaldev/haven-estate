import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Homepage from "@/src/Page/Homepage";

export const metadata: Metadata = pageMeta({
  title: "Homes for Sale & Rent in Bangladesh",
  description: "Find houses, apartments, condos and land for sale or rent in Bangladesh. Compare prices and photos, schedule a viewing and book your next home online.",
  path: "/", image: "home", twitterImage: "twitter", alt: "Haven Estate – Homes for sale and rent in Bangladesh",
});

export default function Home() {
  return <Homepage />;
}
