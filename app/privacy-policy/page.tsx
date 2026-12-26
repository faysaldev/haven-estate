import { getPolicy } from "@/lib/policies";
import { Metadata } from "next";
import PrivacyPolicy from "@/src/Page/PrivacyPolicy/PrivacyPolicy";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Privacy Policy | How We Protect Your Data",
  description:
    "Read Haven Estates' privacy policy to understand how we collect, use, and protect your personal information. Your privacy is important to us.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | Haven Estates",
    description:
      "Learn how Haven Estates protects your personal information and data privacy.",
    url: `${siteUrl}/privacy-policy`,
    type: "website",
  },
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
};

const PrivacyPolicyPage = async () => {
  return <PrivacyPolicy content={await getPolicy("privacy-policy")} />;
};

export default PrivacyPolicyPage;
