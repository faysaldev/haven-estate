"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Monitor, ShieldCheck, Smartphone, UserRound } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog, type Confirmation } from "@/src/components/dashboard/ConfirmDialog";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { ProfileSkeleton, RowsSkeleton } from "@/src/components/dashboard/skeletons";
import type { Tab } from "@/src/components/dashboard/Tabs";
import { field, fresh, panel } from "@/src/components/leads/fields";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useGetProfilesQuery, useUpdateProfileMutation } from "@/src/redux/features/Buyer/buyers";
import {
  useChangePasswordMutation, useGetDevicesQuery, useSignOutDeviceMutation, useSignOutOthersMutation, type Device,
} from "@/src/redux/features/auth/authApi";
import { setUser, type User } from "@/src/redux/features/auth/authSlice";
import { useAppDispatch } from "@/src/redux/hooks";
import { apiError } from "@/src/utils/apiError";
import { describeDevice } from "@/src/utils/device";
import { roleLabels } from "@/src/utils/roles";

type Profile = User & { notifications?: boolean };

/** The tabs everyone has, staff and buyers. */
export const profileTabs: Tab[] = [
  { id: "profile", label: "Profile", icon: UserRound, content: <ProfileTab /> },
  { id: "security", label: "Security", icon: ShieldCheck, content: <Devices /> },
];

function ProfileTab() {
  const { data, isFetching, refetch } = useGetProfilesQuery(undefined, fresh);
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      {data ? <Details profile={data as Profile} /> : (
        <PageState loading={isFetching} skeleton={<ProfileSkeleton />} message="Your profile could not be loaded." onRetry={refetch} />
      )}
      <Password />
    </div>
  );
}

export function Section({ title, text, actions, children }: {
  title: string; text: string; actions?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <section className={panel + " space-y-5 p-5 sm:p-6"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-sans font-semibold text-haven-navy">{title}</h2>
          <p className="mt-0.5 text-sm text-haven-muted">{text}</p>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

function Details({ profile }: { profile: Profile }) {
  const dispatch = useAppDispatch();
  const [update, { isLoading }] = useUpdateProfileMutation();
  // A buyer's installments are found by their email, so only staff can change theirs here.
  // Only follow-up emails can be turned off, and buyers have none.
  const staff = profile.role !== "user";
  // The new address waiting for its code.
  const [pending, setPending] = useState<string>();

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const email = text("email").toLowerCase();
    const code = email === pending && text("code");
    try {
      const { data } = await update({
        name: text("name"), email,
        ...(staff && { notifications: form.get("notifications") === "on" }),
        // Accounts without a phone number can be saved without adding one.
        ...(text("phoneNumber") && { phoneNumber: text("phoneNumber") }),
        ...(code && { code }),
      }).unwrap();
      if (data?.verificationRequired) {
        setPending(email);
        toast.info("Enter the code we sent to " + email);
        return;
      }
      setPending(undefined);
      dispatch(setUser(data));
      toast.success("Profile saved");
    } catch (error) {
      toast.error(apiError(error, "Could not save your profile. Try again."));
    }
  };

  return (
    <Section title="Your Details" text={roleLabels[profile.role]}>
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Full name *</Label>
          <Input id="profile-name" name="name" autoComplete="name" required minLength={3} maxLength={120} defaultValue={profile.name} className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="profile-email">Email *</Label>
          <Input
            id="profile-email" name="email" type="email" autoComplete="email" required readOnly={!staff} defaultValue={profile.email}
            className={field + (staff ? "" : " bg-haven-mist text-haven-muted")}
          />
          <p className="text-sm text-haven-muted">
            {staff ? "You sign in with this email. We send a code to a new one before it changes."
              : "You sign in with this email, and it links your purchases to you. Contact us to change it."}
          </p>
        </div>
        {pending && (
          <div className="space-y-2">
            <Label htmlFor="profile-code">Code sent to {pending} *</Label>
            <Input
              id="profile-code" name="code" required autoFocus autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6}
              title="Six digits" className={field}
            />
            <button type="button" className="text-sm text-haven-navy underline underline-offset-4" onClick={() => setPending(undefined)}>
              Clear the code, then save again to get a new one
            </button>
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="profile-phone">Phone number</Label>
          <Input
            id="profile-phone" name="phoneNumber" type="tel" autoComplete="tel" required={!!profile.phoneNumber} minLength={10} maxLength={32}
            defaultValue={profile.phoneNumber} className={field}
          />
        </div>
        {staff && (
          <label className="flex items-center gap-3 text-sm text-haven-navy">
            <input type="checkbox" name="notifications" defaultChecked={profile.notifications !== false} className="size-4 accent-haven-action" />
            Email me about my follow-ups
          </label>
        )}
        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Save Changes"}</Button>
        </div>
      </form>
    </Section>
  );
}

function Password() {
  const [change, { isLoading }] = useChangePasswordMutation();
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const [oldPassword, newPassword, again] = ["oldPassword", "newPassword", "again"].map((key) => String(form.get(key)));
    if (!/[a-zA-Z]/.test(newPassword) || !/\d/.test(newPassword)) return toast.error("Use at least one letter and one number.");
    if (newPassword !== again) return toast.error("The new passwords do not match.");
    if (newPassword === oldPassword) return toast.error("Choose a password you are not using now.");
    try {
      // This signs out every device, so the sign-in page opens next.
      await change({ oldPassword, newPassword }).unwrap();
      toast.success("Password changed. Sign in with your new password.");
    } catch (error) {
      toast.error(apiError(error, "Could not change your password. Try again."));
    }
  };
  return (
    <Section title="Change Password" text="You are signed out on every device, including this one">
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="old-password">Current password *</Label>
          <Input id="old-password" name="oldPassword" type="password" autoComplete="current-password" required className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-password">New password *</Label>
          <Input id="new-password" name="newPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={72} className={field} />
          <p className="text-sm text-haven-muted">At least 8 characters, with a letter and a number.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="again-password">New password again *</Label>
          <Input id="again-password" name="again" type="password" autoComplete="new-password" required className={field} />
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Change Password"}</Button>
        </div>
      </form>
    </Section>
  );
}

const lastSeen = ({ current, lastActiveAt, createdAt }: Device) => {
  if (current) return "Active now";
  const date = lastActiveAt ?? createdAt;
  return date ? "Last active " + formatDistanceToNow(new Date(date), { addSuffix: true }) : "Last active: not known";
};

function Devices() {
  const { data: devices, isFetching, refetch } = useGetDevicesQuery(undefined, fresh);
  const [signOut] = useSignOutDeviceMutation();
  const [signOutOthers] = useSignOutOthersMutation();
  const [ask, setAsk] = useState<Confirmation>();
  const others = devices?.filter(({ current }) => !current).length ?? 0;
  return (
    <Section
      title="Signed-in Devices" text="If you do not recognise a device, sign it out and change your password"
      actions={others > 0 && (
        <Button variant="outline" onClick={() => setAsk({
          title: "Sign out all other devices?", button: "Sign Out Others", done: "All other devices are signed out",
          text: `${others === 1 ? "One device needs" : others + " devices need"} to sign in again. You stay signed in here.`,
          run: () => signOutOthers().unwrap(),
        })}>Sign Out All Others</Button>
      )}
    >
      {!devices ? <PageState loading={isFetching} skeleton={<RowsSkeleton action />} message="Your devices could not be loaded." onRetry={refetch} /> : (
        <ul className="divide-y divide-haven-navy/10">
          {devices.map((device) => {
            const { name, mobile } = describeDevice(device.userAgent);
            const Icon = mobile ? Smartphone : Monitor;
            return (
              <li key={device._id} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-haven-mist text-haven-navy"><Icon className="size-5" /></span>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="flex flex-wrap items-center gap-2 font-semibold text-haven-navy">
                    {name}
                    {device.current && <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">This device</Badge>}
                  </p>
                  <p className="text-haven-muted wrap-anywhere">IP {device.ip ?? "not known"} · {lastSeen(device)}</p>
                </div>
                {!device.current && (
                  <Button size="sm" variant="outline" aria-label={"Sign out " + name} onClick={() => setAsk({
                    title: "Sign out this device?", text: "Anyone using it needs your password to sign in again.",
                    button: "Sign Out", done: "Device signed out", about: { name, note: "IP " + (device.ip ?? "not known") },
                    run: () => signOut(device._id).unwrap(),
                  })}>Sign Out</Button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <ConfirmDialog ask={ask} onClose={() => setAsk(undefined)} />
    </Section>
  );
}
