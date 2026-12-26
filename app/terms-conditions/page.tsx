import { getPolicy } from "@/lib/policies";
import { Metadata } from "next";
import TermsConditions from "@/src/Page/TermsConditions/TermsConditions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Terms & Conditions | Service Agreement",
  description:
    "Read Haven Estates' terms and conditions. Understand your rights and responsibilities when using our real estate services and platform.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms & Conditions | Haven Estates",
    description:
      "Our service agreement and terms of use for Haven Estates platform.",
    url: `${siteUrl}/terms-conditions`,
    type: "website",
  },
  alternates: {
    canonical: `${siteUrl}/terms-conditions`,
  },
};

export default async function TermsConditionsPage() {
  return <TermsConditions content={await getPolicy("terms-conditions")} />;
}
