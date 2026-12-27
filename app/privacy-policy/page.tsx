import type { Metadata } from "next";
import { getPolicy } from "@/lib/policies";
import { pageMeta } from "@/lib/seo";
import PrivacyPolicy from "@/src/Page/PrivacyPolicy/PrivacyPolicy";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "What personal information Haven Estate collects when you search, book or contact us, why we need it, who we share it with, and the choices you have.",
  path: "/privacy-policy", image: "privacy", alt: "Haven Estate privacy policy",
});

export default async function PrivacyPolicyPage() {
  return <PrivacyPolicy content={await getPolicy("privacy-policy")} />;
}
