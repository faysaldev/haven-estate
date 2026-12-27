"use client";

import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  useCompleteFollowUpMutation, useMoveFollowUpMutation, usePlanFollowUpMutation,
} from "@/src/redux/features/Admin/Leads/leadsApi";
import { followUpLabels, type FollowUp, type FollowUpType } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { Choice, field, FormDialog } from "./fields";

const inputDate = (date: Date) => format(date, "yyyy-MM-dd'T'HH:mm");
function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(10, 0, 0, 0);
  return date;
}

export function FollowUpForm({ lead, followUp, onDone }: { lead: string; followUp?: FollowUp; onDone: () => void }) {
  const [plan, { isLoading: isPlanning }] = usePlanFollowUpMutation();
  const [move, { isLoading: isMoving }] = useMoveFollowUpMutation();
  const [type, setType] = useState<FollowUpType>(followUp?.type ?? "call");
  const [initial] = useState(() => {
    const due = followUp && new Date(followUp.dueAt);
    return inputDate(due && due > new Date() ? due : tomorrow());
  });
  const isSaving = isPlanning || isMoving;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data = { type, dueAt: new Date(String(form.get("dueAt"))).toISOString(), note: String(form.get("note")).trim() };
    try {
      if (followUp) await move({ id: followUp._id, ...data }).unwrap();
      else await plan({ lead, ...data }).unwrap();
      toast.success(followUp ? "Follow-up moved" : "Follow-up planned");
      onDone();
    } catch (error) {
      toast.error(apiError(error, "Could not save this follow-up. Try again."));
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Type</Label>
          <Choice label="Type" value={type} options={followUpLabels} onChange={(value) => setType(value as FollowUpType)} className="w-full" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="follow-up-date">Date and time *</Label>
          <Input
            id="follow-up-date" name="dueAt" type="datetime-local" required defaultValue={initial}
            min={format(new Date(), "yyyy-MM-dd") + "T00:00"} className={field}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="follow-up-note">Note</Label>
        <Textarea id="follow-up-note" name="note" maxLength={1000} defaultValue={followUp?.note} className={field} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isSaving} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : followUp ? "Save Changes" : "Plan Follow-up"}</Button>
      </div>
    </form>
  );
}

function CompleteForm({ followUp, onDone }: { followUp: FollowUp; onDone: () => void }) {
  const [complete, { isLoading }] = useCompleteFollowUpMutation();
  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const result = String(new FormData(event.currentTarget).get("result")).trim();
        try {
          await complete({ id: followUp._id, result }).unwrap();
          toast.success("Follow-up done");
          onDone();
        } catch (error) {
          toast.error(apiError(error, "Could not save the result. Try again."));
        }
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="follow-up-result">What happened? *</Label>
        <Textarea id="follow-up-result" name="result" required maxLength={1000} className={field} />
      </div>
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Mark as Done"}</Button>
      </div>
    </form>
  );
}

export function FollowUpActions({ lead, followUp }: { lead: string; followUp: FollowUp }) {
  const [open, setOpen] = useState<"done" | "move">();
  const close = () => setOpen(undefined);
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      <Button size="sm" onClick={() => setOpen("done")}>Done</Button>
      <Button size="sm" variant="outline" onClick={() => setOpen("move")}>Reschedule</Button>
      <FormDialog title={open === "move" ? "Reschedule Follow-up" : "Finish Follow-up"} open={!!open} onClose={close}>
        {open === "move"
          ? <FollowUpForm lead={lead} followUp={followUp} onDone={close} />
          : <CompleteForm followUp={followUp} onDone={close} />}
      </FormDialog>
    </div>
  );
}
