import { getPolicy } from "@/lib/policies";
import { Metadata } from "next";
import TermsConditions from "@/src/Page/TermsConditions/TermsConditions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Terms & Conditions | Service Agreement",
  description:
    "Read Haven Estate’s terms and conditions. Understand your rights and responsibilities when using our real estate services and platform.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms & Conditions | Haven Estate",
    description:
      "Our service agreement and terms of use for the Haven Estate platform.",
    url: `${siteUrl}/terms-conditions`,
    type: "website",
    siteName: "Haven Estate",
    images: [{ url: `${siteUrl}/social/terms.png`, width: 1200, height: 630, alt: "Haven Estate – Terms and conditions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and conditions | Haven Estate",
    images: [`${siteUrl}/social/terms.png`],
  },
  alternates: {
    canonical: `${siteUrl}/terms-conditions`,
  },
};

export default async function TermsConditionsPage() {
  return <TermsConditions content={await getPolicy("terms-conditions")} />;
}
