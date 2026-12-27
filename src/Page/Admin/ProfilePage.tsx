"use client";

import { UserRound } from "lucide-react";
import { PageBanner } from "@/src/components/dashboard/PageBanner";
import { Tabs } from "@/src/components/dashboard/Tabs";
import { profileTabs } from "@/src/components/profile/ProfileSections";

export default function ProfilePage() {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={UserRound} title="Profile" description="Your details, password and signed-in devices" />
      <Tabs label="Profile" tabs={profileTabs} />
    </div>
  );
}
