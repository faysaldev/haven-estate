import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Contact from "@/src/Page/Contact/Contactpage";

export const metadata: Metadata = pageMeta({
  title: "Contact Our Property Agents in Dhaka",
  description: "Ask about a listing, arrange a viewing or tell us what you are looking for. Call Haven Estate on +880 1646-177169, email us or send a message online.",
  path: "/contact", image: "contact", alt: "Contact Haven Estate",
});

export default function ContactPage() {
  return <Contact />;
}
