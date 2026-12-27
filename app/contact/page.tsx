import { Metadata } from "next";
import Contact from "@/src/Page/Contact/Contactpage";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Haven Estate for property inquiries, viewings, and real estate consultations. Located in Dhaka, Bangladesh. Call +880 1646-177169 or email faysalworkspace@gmail.com.",
  keywords: [
    "contact Haven Estate",
    "real estate inquiry",
    "property consultation",
    "schedule viewing",
    "Dhaka real estate contact",
    "property agent contact",
  ],
  openGraph: {
    title: "Contact Us | Haven Estate",
    description:
      "Get in touch with Haven Estate for property inquiries and consultations. We're here to help you find your dream property.",
    url: `${siteUrl}/contact`,
    type: "website",
    siteName: "Haven Estate",
    images: [
      {
        url: `${siteUrl}/social/contact.png`,
        width: 1200,
        height: 630,
        alt: "Contact Haven Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Haven Estate",
    description:
      "Get in touch for property inquiries and consultations. We're here to help!",
    images: [`${siteUrl}/social/contact.png`],
  },
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return <Contact />;
}
