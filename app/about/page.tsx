import { Metadata } from "next";
import About from "@/src/Page/About/Aboutpage";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "About Us | Your Trusted Real Estate Partner",
  description:
    "Learn about Haven Estates - Bangladesh's premier real estate company. With years of experience, we've helped thousands find their dream properties. Discover our mission, values, and expert team.",
  keywords: [
    "about Haven Estates",
    "real estate company Bangladesh",
    "property experts",
    "trusted real estate agent",
    "our team",
    "company history",
  ],
  openGraph: {
    title: "About Haven Estates | Your Trusted Real Estate Partner",
    description:
      "Discover Haven Estates - a trusted name in Bangladesh real estate since 2015. Professional service, transparent dealings, and exceptional properties.",
    url: `${siteUrl}/about`,
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-about.jpg`,
        width: 1200,
        height: 630,
        alt: "About Haven Estates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Haven Estates",
    description:
      "Your trusted real estate partner in Bangladesh. Professional service with excellence.",
    images: [`${siteUrl}/og-about.jpg`],
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return <About />;
}
