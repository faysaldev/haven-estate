"use client";

import { Settings, Users } from "lucide-react";
import { PageBanner } from "@/src/components/dashboard/PageBanner";
import { Tabs, type Tab } from "@/src/components/dashboard/Tabs";
import { profileTabs } from "@/src/components/profile/ProfileSections";
import { AgentList } from "@/src/components/settings/AgentList";

const tabs: Tab[] = [...profileTabs, { id: "agents", label: "Agents", icon: Users, content: <AgentList /> }];

export default function GeneralSettings() {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={Settings} title="General Settings" description="Your profile and security, and the property agents" />
      <Tabs label="General settings" tabs={tabs} />
    </div>
  );
}
