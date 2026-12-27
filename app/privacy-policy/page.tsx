import { getPolicy } from "@/lib/policies";
import { Metadata } from "next";
import PrivacyPolicy from "@/src/Page/PrivacyPolicy/PrivacyPolicy";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app";

export const metadata: Metadata = {
  title: "Privacy Policy | How We Protect Your Data",
  description:
    "Read Haven Estate’s privacy policy to understand how we collect, use, and protect your personal information. Your privacy is important to us.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | Haven Estate",
    description:
      "Learn how Haven Estate protects your personal information and data privacy.",
    url: `${siteUrl}/privacy-policy`,
    type: "website",
    siteName: "Haven Estate",
    images: [{ url: `${siteUrl}/social/privacy.png`, width: 1200, height: 630, alt: "Haven Estate – Privacy policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy policy | Haven Estate",
    images: [`${siteUrl}/social/privacy.png`],
  },
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
};

const PrivacyPolicyPage = async () => {
  return <PrivacyPolicy content={await getPolicy("privacy-policy")} />;
};

export default PrivacyPolicyPage;
