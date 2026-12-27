import { UserRound } from "lucide-react";
import { PageBanner } from "@/src/components/dashboard/PageBanner";
import { ProfileSections } from "@/src/components/profile/ProfileSections";

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={UserRound} title="Profile" description="Your details, password and signed-in devices" />
      <ProfileSections />
    </div>
  );
}
