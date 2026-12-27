"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useConvertLeadMutation, useSetLeadStageMutation } from "@/src/redux/features/Admin/Leads/leadsApi";
import { stageLabels, type Lead, type Stage } from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { field, FormDialog } from "./fields";

// One set of rules for the board, the list and the lead's own page. Render `dialog` once.
export function useLeadStage() {
  const [setStage, { isLoading: isMoving }] = useSetLeadStageMutation();
  const [convert, { isLoading: isConverting }] = useConvertLeadMutation();
  const [losing, setLosing] = useState<Lead>();

  const save = async (lead: Lead, stage: Stage, lostReason?: string) => {
    try {
      await setStage({ id: lead._id, stage, lostReason }).unwrap();
      toast.success(`${lead.name} moved to ${stageLabels[stage]}`);
      return true;
    } catch (error) {
      toast.error(apiError(error, "Could not move this lead. Try again."));
      return false;
    }
  };

  const move = async (lead: Lead, stage: Stage) => {
    if (stage === lead.stage || lead.stage === "won") return;
    if (stage === "lost") return setLosing(lead);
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
    <FormDialog title={`Why was ${losing?.name ?? "this lead"} lost?`} open={!!losing} onClose={() => setLosing(undefined)}>
      <form
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          const reason = String(new FormData(event.currentTarget).get("reason")).trim();
          if (losing && (await save(losing, "lost", reason))) setLosing(undefined);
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
  );

  return { move, dialog, busy: isMoving || isConverting };
}
