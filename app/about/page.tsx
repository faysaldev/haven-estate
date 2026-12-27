import { Metadata } from "next";
import About from "@/src/Page/About/Aboutpage";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "About Us | Your Trusted Real Estate Partner",
  description:
    "Learn about Haven Estate - Bangladesh's premier real estate company. With years of experience, we've helped thousands find their dream properties. Discover our mission, values, and expert team.",
  keywords: [
    "about Haven Estate",
    "real estate company Bangladesh",
    "property experts",
    "trusted real estate agent",
    "our team",
    "company history",
  ],
  openGraph: {
    title: "About Haven Estate | Your Trusted Real Estate Partner",
    description:
      "Discover Haven Estate - a trusted name in Bangladesh real estate since 2015. Professional service, transparent dealings, and exceptional properties.",
    url: `${siteUrl}/about`,
    type: "website",
    siteName: "Haven Estate",
    images: [
      {
        url: `${siteUrl}/social/about.png`,
        width: 1200,
        height: 630,
        alt: "About Haven Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Haven Estate",
    description:
      "Your trusted real estate partner in Bangladesh. Professional service with excellence.",
    images: [`${siteUrl}/social/about.png`],
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return <About />;
}
