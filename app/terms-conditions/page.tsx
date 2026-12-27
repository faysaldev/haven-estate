import type { Metadata } from "next";
import { getPolicy } from "@/lib/policies";
import { pageMeta } from "@/lib/seo";
import TermsConditions from "@/src/Page/TermsConditions/TermsConditions";

export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions",
  description: "The rules for using Haven Estate: accounts, property information, viewings, booking a property with an advance payment, cancellations and liability.",
  path: "/terms-conditions", image: "terms", alt: "Haven Estate terms and conditions",
});

export default async function TermsConditionsPage() {
  return <TermsConditions content={await getPolicy("terms-conditions")} />;
}
