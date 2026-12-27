"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  useCreateLeadMutation, useGetLeadStaffQuery, useUpdateLeadMutation,
} from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { sourceLabels, stagesWithout, type Lead, type Source, type Stage } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";
import { Choice, field } from "./fields";
import { usePlanFields } from "./FollowUpForms";

// Won and lost have their own steps on the lead.
const openStages = stagesWithout("won", "lost");

export function LeadForm({ lead, onDone }: { lead?: Lead; onDone: () => void }) {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const canAssign = !lead && manages;
  const { data: staff } = useGetLeadStaffQuery(undefined, { skip: !canAssign });
  const [create, { isLoading: isCreating }] = useCreateLeadMutation();
  const [update, { isLoading: isUpdating }] = useUpdateLeadMutation();
  const [source, setSource] = useState<Source>(lead?.source ?? "phone");
  const [assignedTo, setAssignedTo] = useState("auto");
  const [stage, setStage] = useState<Stage>("new");
  const [existing, setExisting] = useState<{ _id: string; name: string }>();
  const plan = usePlanFields();
  const follows = !lead && stage === "follow_up";
  // Someone has to do the follow-up, so "nobody" is not a choice then.
  const assignee = follows && assignedTo === "none" ? "auto" : assignedTo;
  const isSaving = isCreating || isUpdating;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    if (!text("email") && !text("phone")) return toast.error("Enter an email or a phone number.");
    const data = {
      name: text("name"), email: text("email"), phone: text("phone"), source,
      budget: text("budget") ? Number(text("budget")) : null,
    };
    setExisting(undefined);
    try {
      if (lead) await update({ id: lead._id, data }).unwrap();
      else await create({
        ...data, stage, note: text("note"), ...(follows && { followUp: plan.read(form) }),
        ...(canAssign && assignee !== "none" && { assignedTo: assignee }),
      }).unwrap();
      toast.success(lead ? "Lead updated" : "Lead added");
      onDone();
    } catch (error) {
      const match = (error as { data?: { lead?: { _id: string; name: string } } }).data?.lead;
      if (match) return setExisting(match);
      toast.error(apiError(error, "Could not save this lead. Try again."));
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="lead-name">Full name *</Label>
        <Input id="lead-name" name="name" defaultValue={lead?.name} maxLength={120} required className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="lead-phone">Phone number</Label>
          <Input id="lead-phone" name="phone" type="tel" defaultValue={lead?.phone} minLength={7} maxLength={40} className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lead-email">Email</Label>
          <Input id="lead-email" name="email" type="email" defaultValue={lead?.email} className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lead-budget">Budget ($)</Label>
          <Input id="lead-budget" name="budget" type="number" min={0} step="any" defaultValue={lead?.budget} className={field} />
        </div>
        <div className="space-y-2">
          <Label>Source</Label>
          <Choice label="Source" value={source} options={sourceLabels} onChange={(value) => setSource(value as Source)} className="w-full" />
        </div>
      </div>
      {!lead && (
        <div className="space-y-2">
          <Label>Status</Label>
          <Choice label="Status" value={stage} options={openStages} onChange={(value) => setStage(value as Stage)} className="w-full" />
        </div>
      )}
      {canAssign && (
        <div className="space-y-2">
          <Label>{follows ? "Who follows up *" : "Assign to"}</Label>
          <Choice
            label={follows ? "Who follows up" : "Assign to"} value={assignee} onChange={setAssignedTo} className="w-full"
            options={{
              auto: "Next agent in turn", ...(!follows && { none: "Nobody yet" }),
              ...Object.fromEntries((staff ?? []).map((person) => [person._id, person.name])),
            }}
          />
        </div>
      )}
      {follows && plan.fields}
      {!lead && (
        <div className="space-y-2">
          <Label htmlFor="lead-note">What are they looking for?</Label>
          <Textarea id="lead-note" name="note" maxLength={5000} className={field} />
        </div>
      )}
      {existing && (
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 wrap-anywhere">
          {existing.name} is already a lead with this email or phone.{" "}
          <Link href={"/admin/leads/" + existing._id} onClick={onDone} className="font-semibold underline underline-offset-4">Open that lead</Link>
        </p>
      )}
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isSaving} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : lead ? "Save Changes" : "Add Lead"}</Button>
      </div>
    </form>
  );
}
