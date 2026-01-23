import { Metadata } from "next";
import Contact from "@/src/Page/Contact/Contactpage";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch with Haven Estates",
  description:
    "Contact Haven Estates for property inquiries, viewings, and real estate consultations. Located in Dhaka, Bangladesh. Call +880 1646-177169 or email faysalworkspace@gmail.com.",
  keywords: [
    "contact Haven Estates",
    "real estate inquiry",
    "property consultation",
    "schedule viewing",
    "Dhaka real estate contact",
    "property agent contact",
  ],
  openGraph: {
    title: "Contact Us | Haven Estates",
    description:
      "Get in touch with Haven Estates for property inquiries and consultations. We're here to help you find your dream property.",
    url: `${siteUrl}/contact`,
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-contact.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact Haven Estates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Haven Estates",
    description:
      "Get in touch for property inquiries and consultations. We're here to help!",
    images: [`${siteUrl}/og-contact.jpg`],
  },
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return <Contact />;
}
