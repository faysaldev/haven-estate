"use client";

import Link from "next/link";
import { Settings } from "lucide-react";
import { PageBanner } from "@/src/components/dashboard/PageBanner";
import { Tabs } from "@/src/components/dashboard/Tabs";
import { profileTabs } from "@/src/components/profile/ProfileSections";

export default function BuyerSettings() {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={Settings} title="Settings" description="Your details, password and signed-in devices" />
      <Tabs label="Settings" tabs={profileTabs} />
      <p className="text-sm text-haven-muted">
        Need help with your account? <Link href="/contact" className="text-haven-navy underline underline-offset-4">Contact support</Link>
      </p>
    </div>
  );
}
