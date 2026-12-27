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
import { followUpLabels, stageLabels, stagesWithout, type FollowUp, type FollowUpPlan, type FollowUpType, type Stage } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { Choice, field, FormDialog } from "./fields";

const inputDate = (date: Date) => format(date, "yyyy-MM-dd'T'HH:mm");
function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(10, 0, 0, 0);
  return date;
}

/** Type, date and note of a follow-up, for any form that plans one. `read` returns them on submit. */
export function usePlanFields(followUp?: FollowUp) {
  const [type, setType] = useState<FollowUpType>(followUp?.type ?? "call");
  const [initial] = useState(() => {
    const due = followUp && new Date(followUp.dueAt);
    return inputDate(due && due > new Date() ? due : tomorrow());
  });
  const read = (form: FormData): FollowUpPlan => ({
    type, dueAt: new Date(String(form.get("dueAt"))).toISOString(), note: String(form.get("followUpNote")).trim(),
  });
  const fields = (
    <>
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
        <Label htmlFor="follow-up-note">Follow-up note</Label>
        <Textarea id="follow-up-note" name="followUpNote" maxLength={1000} defaultValue={followUp?.note} className={field} />
      </div>
    </>
  );
  return { fields, read };
}

export function FollowUpForm({ lead, followUp, onDone }: { lead: string; followUp?: FollowUp; onDone: () => void }) {
  const [plan, { isLoading: isPlanning }] = usePlanFollowUpMutation();
  const [move, { isLoading: isMoving }] = useMoveFollowUpMutation();
  const { fields, read } = usePlanFields(followUp);
  const isSaving = isPlanning || isMoving;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = read(new FormData(event.currentTarget));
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
      {fields}
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isSaving} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : followUp ? "Save Changes" : "Plan Follow-up"}</Button>
      </div>
    </form>
  );
}

type FollowedLead = { _id: string; stage: Stage };

function CompleteForm({ lead, followUp, onDone }: { lead: FollowedLead; followUp: FollowUp; onDone: () => void }) {
  const [complete, { isLoading }] = useCompleteFollowUpMutation();
  const { fields, read } = usePlanFields();
  // "auto" sends no status, so the server applies its own rule.
  const [next, setNext] = useState("auto");
  const waiting = lead.stage === "follow_up";
  const options = {
    auto: waiting ? stageLabels.contacted : "Keep as " + stageLabels[lead.stage],
    ...stagesWithout("won", waiting ? "contacted" : lead.stage), follow_up: "Follow up again",
  };
  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const result = String(form.get("result")).trim();
        try {
          await complete({
            id: followUp._id, result, ...(next !== "auto" && { stage: next as Stage }), ...(next === "follow_up" && { followUp: read(form) }),
          }).unwrap();
          toast.success(next === "follow_up" ? "Follow-up done, and the next one is planned" : "Follow-up done");
          onDone();
        } catch (error) {
          toast.error(apiError(error, "Could not save the result. Try again."));
        }
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="follow-up-result">What happened? *</Label>
        <Textarea id="follow-up-result" name="result" required maxLength={next === "lost" ? 500 : 1000} className={field} />
      </div>
      {lead.stage !== "won" && (
        <div className="space-y-2">
          <Label>Lead status after this</Label>
          <Choice label="Lead status after this" value={next} options={options} onChange={setNext} className="w-full" />
          {next === "auto" && waiting && (
            <p className="text-sm text-haven-muted">If this lead has another follow-up planned, it stays in Follow-up.</p>
          )}
          {next === "lost" && <p className="text-sm text-haven-muted">What you wrote above is saved as the reason. Other open follow-ups are closed.</p>}
        </div>
      )}
      {next === "follow_up" && fields}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Mark as Done"}</Button>
      </div>
    </form>
  );
}

export function FollowUpActions({ lead, followUp }: { lead: FollowedLead; followUp: FollowUp }) {
  const [open, setOpen] = useState<"done" | "move">();
  const close = () => setOpen(undefined);
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      <Button size="sm" onClick={() => setOpen("done")}>Done</Button>
      <Button size="sm" variant="outline" onClick={() => setOpen("move")}>Reschedule</Button>
      <FormDialog title={open === "move" ? "Reschedule Follow-up" : "Finish Follow-up"} open={!!open} onClose={close}>
        {open === "move"
          ? <FollowUpForm lead={lead._id} followUp={followUp} onDone={close} />
          : <CompleteForm lead={lead} followUp={followUp} onDone={close} />}
      </FormDialog>
    </div>
  );
}
