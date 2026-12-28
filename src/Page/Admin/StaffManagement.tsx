"use client";

import { useState } from "react";
import { Mail, Phone, UserPlus, Users } from "lucide-react";
import { toast } from "sonner";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { CardListSkeleton } from "@/src/components/dashboard/skeletons";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import {
  useGetStaffQuery,
  useInviteStaffMutation,
  useUpdateStaffMutation,
} from "@/src/redux/features/Admin/Staff/staffApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { StaffMember } from "@/src/types/admin.type";
import { apiError } from "@/src/utils/apiError";
import { roleLabels, staffRoles, type StaffRole } from "@/src/utils/roles";

const access: Record<StaffRole, string> = {
  admin: "Everything, including staff and site settings",
  manager: "Leads, customers, projects, properties, viewings, requests and bookings",
  agent: "Their own leads and customers, plus viewings and requests for their listings",
  accountant: "Finance, approves payments",
};

function RoleSelect({ value, label, disabled, onChange }: {
  value: StaffRole; label: string; disabled?: boolean; onChange: (role: StaffRole) => void;
}) {
  return (
    <Select value={value} disabled={disabled} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="min-w-40 border-haven-navy/20 bg-white">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-white border-haven-navy/20">
        {staffRoles.map((role) => (
          <SelectItem key={role} value={role}>{roleLabels[role]}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default function StaffManagement() {
  const me = useAppSelector(selectCurrentUser);
  const { data: staff, isFetching, refetch } = useGetStaffQuery();
  const [update, { isLoading: isUpdating }] = useUpdateStaffMutation();
  const [open, setOpen] = useState(false);

  const change = async (member: StaffMember, changes: { role?: StaffRole; isSuspended?: boolean }) => {
    const question = changes.role
      ? `Change ${member.name} to ${roleLabels[changes.role]}? Access: ${access[changes.role]}.`
      : changes.isSuspended && `Deactivate ${member.name}? They are signed out and cannot sign in.`;
    if (question && !confirm(question)) return;
    try {
      await update({ id: member._id, ...changes }).unwrap();
      toast.success(member.name + " updated");
    } catch (error) {
      toast.error(apiError(error, "Could not update this staff member. Try again."));
    }
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Users}
        title="Staff"
        description="Invite your team and choose what each person can do"
        count={{ label: "Total Staff", value: staff?.length }} loading={isFetching}
      />
      <div className="flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl px-6 py-3 h-auto">
              <UserPlus className="w-5 h-5" /> Invite Staff
            </Button>
          </DialogTrigger>
          <DialogContent
            aria-describedby={undefined}
            className="max-h-[90dvh] overflow-y-auto rounded-2xl border border-haven-navy/10 bg-white"
          >
            <DialogHeader className="border-b border-haven-navy/10 pb-4">
              <DialogTitle className="text-xl font-sans text-haven-navy">Invite Staff</DialogTitle>
            </DialogHeader>
            <InviteForm onDone={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {!staff ? (
        <PageState loading={isFetching} skeleton={<CardListSkeleton avatar />} message="Staff could not be loaded." onRetry={refetch} />
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {staff.map((member) => (
            <li
              key={member._id}
              className="flex flex-col gap-4 rounded-2xl border border-haven-navy/10 bg-white p-5 xl:flex-row xl:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <div aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-haven-navy text-lg font-bold text-white">
                  {member.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 wrap-anywhere">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-haven-navy">{member.name}</h2>
                    <Badge
                      variant="outline"
                      className={member.isSuspended
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"}
                    >
                      {member.isSuspended ? "Deactivated" : "Active"}
                    </Badge>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-haven-muted">
                    <span className="flex items-center gap-1.5"><Mail className="size-3.5 shrink-0" />{member.email}</span>
                    <span className="flex items-center gap-1.5"><Phone className="size-3.5 shrink-0" />{member.phoneNumber}</span>
                  </div>
                </div>
              </div>
              {member._id === me?._id ? (
                <p className="text-sm text-haven-muted">{roleLabels[member.role]} (you)</p>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <RoleSelect
                    value={member.role}
                    label={"Role for " + member.name}
                    disabled={isUpdating}
                    onChange={(role) => change(member, { role })}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isUpdating}
                    onClick={() => change(member, { isSuspended: !member.isSuspended })}
                  >
                    {member.isSuspended ? "Reactivate" : "Deactivate"}
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function InviteForm({ onDone }: { onDone: () => void }) {
  const [invite, { isLoading }] = useInviteStaffMutation();
  const [role, setRole] = useState<StaffRole>("agent");
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key));
    try {
      const { existing, emailSent } = await invite({
        name: text("name"), email: text("email"), phoneNumber: text("phoneNumber"), role,
      }).unwrap();
      if (!emailSent)
        toast.warning("Staff member added, but the email failed. Ask them to use Forgot password on the sign-in page.");
      else toast.success(existing ? "Their existing account now has staff access." : "Invitation sent.");
      onDone();
    } catch (error) {
      toast.error(apiError(error, "Could not send this invitation. Try again."));
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      {[
        { id: "name", label: "Full name", type: "text", min: 3, max: 100 },
        { id: "email", label: "Email", type: "email" },
        { id: "phoneNumber", label: "Phone number", type: "tel", min: 10, max: 15 },
      ].map(({ id, label, type, min, max }) => (
        <div key={id} className="space-y-2">
          <Label htmlFor={"staff-" + id}>{label} *</Label>
          <Input
            id={"staff-" + id} name={id} type={type} minLength={min} maxLength={max} required
            className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
          />
        </div>
      ))}
      <div className="space-y-2">
        <Label>Role *</Label>
        <RoleSelect value={role} label="Role" onChange={setRole} />
        <p className="text-sm text-haven-muted">{access[role]}</p>
      </div>
      <p className="text-sm text-haven-muted">
        They get an email with a link to set their own password. If the email already belongs to a buyer, that account becomes a staff account.
      </p>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Sending…" : "Send Invitation"}</Button>
      </div>
    </form>
  );
}
