import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import About from "@/src/Page/About/Aboutpage";

export const metadata: Metadata = pageMeta({
  title: "About Our Real Estate Team in Dhaka",
  description: "Meet Haven Estate, the Dhaka team that helps people buy and rent homes across Bangladesh, from the first search and viewing to the day they move in.",
  path: "/about", image: "about", alt: "About Haven Estate",
});

export default function AboutPage() {
  return <About />;
}
