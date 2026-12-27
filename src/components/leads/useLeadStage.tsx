"use client";

import { useState } from "react";
import { toast } from "sonner";
import { usePlanFields } from "./FollowUpForms";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useConvertLeadMutation, useGetLeadStaffQuery, useSetLeadStageMutation } from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { stageLabels, type FollowUpPlan, type Lead, type Stage } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";
import { Choice, field, FormDialog } from "./fields";

// One set of rules for the board, the list and the lead's own page. Render `dialog` once.
export function useLeadStage() {
  const [setStage, { isLoading: isMoving }] = useSetLeadStageMutation();
  const [convert, { isLoading: isConverting }] = useConvertLeadMutation();
  const [losing, setLosing] = useState<Lead>();
  const [planning, setPlanning] = useState<Lead>();

  const save = async (lead: Lead, stage: Stage, details?: { lostReason?: string; followUp?: FollowUpPlan; assignedTo?: string }) => {
    try {
      await setStage({ id: lead._id, stage, ...details }).unwrap();
      toast.success(`${lead.name} moved to ${stageLabels[stage]}`);
      return true;
    } catch (error) {
      toast.error(apiError(error, "Could not move this lead. Try again."));
      return false;
    }
  };

  const move = async (lead: Lead, stage: Stage) => {
    if (stage === lead.stage || lead.stage === "won") return;
    // Wait until the key press that chose the status is over, or it also acts on the dialog.
    if (stage === "lost") return void setTimeout(() => setLosing(lead));
    if (stage === "follow_up") return void setTimeout(() => setPlanning(lead));
    if (stage !== "won") return void (await save(lead, stage));
    if (!confirm(`Convert ${lead.name} to a customer? Their details are copied and this lead is closed as won. This cannot be undone.`)) return;
    try {
      await convert(lead._id).unwrap();
      toast.success(`${lead.name} is now a customer`);
    } catch (error) {
      toast.error(apiError(error, "Could not convert this lead. Try again."));
    }
  };

  const dialog = (
    <>
      <FormDialog title={`Follow up with ${planning?.name ?? "this lead"}`} open={!!planning} onClose={() => setPlanning(undefined)}>
        {planning && (
          <PlanForm
            lead={planning} busy={isMoving} onCancel={() => setPlanning(undefined)}
            onSave={async (details) => { if (await save(planning, "follow_up", details)) setPlanning(undefined); }}
          />
        )}
      </FormDialog>
      <FormDialog title={`Why was ${losing?.name ?? "this lead"} lost?`} open={!!losing} onClose={() => setLosing(undefined)}>
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            const reason = String(new FormData(event.currentTarget).get("reason")).trim();
            if (losing && (await save(losing, "lost", { lostReason: reason }))) setLosing(undefined);
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="lost-reason">Reason *</Label>
            <Textarea id="lost-reason" name="reason" required maxLength={500} placeholder="For example, chose another area" className={field} />
          </div>
          <p className="text-sm text-haven-muted">Open follow-ups are closed. A new inquiry from this person reopens the lead.</p>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setLosing(undefined)}>Cancel</Button>
            <Button type="submit" disabled={isMoving}>{isMoving ? "Saving…" : "Mark as Lost"}</Button>
          </div>
        </form>
      </FormDialog>
    </>
  );

  return { move, dialog, busy: isMoving || isConverting };
}

// The person who has the lead does its follow-ups. Only managers can choose someone else.
function PlanForm({ lead, busy, onSave, onCancel }: {
  lead: Lead; busy: boolean; onCancel: () => void; onSave: (details: { followUp: FollowUpPlan; assignedTo?: string }) => void;
}) {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const { data: staff } = useGetLeadStaffQuery(undefined, { skip: !manages });
  const { fields, read } = usePlanFields();
  const person = lead.assignedTo;
  const [assignedTo, setAssignedTo] = useState(person?._id ?? "auto");
  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault();
      onSave({ followUp: read(new FormData(event.currentTarget)), ...(manages && { assignedTo }) });
    }}>
      {manages && (
        <div className="space-y-2">
          <Label>Who follows up *</Label>
          <Choice
            label="Who follows up" value={assignedTo} onChange={setAssignedTo} className="w-full"
            options={{
              auto: "Next agent in turn",
              ...(person && { [person._id]: person.name + (person.isSuspended ? " (deactivated)" : "") }),
              ...Object.fromEntries((staff ?? []).map(({ _id, name }) => [_id, name])),
            }}
          />
          <p className="text-sm text-haven-muted">The lead is assigned to this person.</p>
        </div>
      )}
      {fields}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" disabled={busy} onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save Follow-up"}</Button>
      </div>
    </form>
  );
}
