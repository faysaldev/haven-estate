"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useDecidePaymentMutation } from "@/src/redux/features/Admin/Finance/financeApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { Payment } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money } from "@/src/utils/finance";
import { canApprove } from "@/src/utils/roles";
import { Button } from "@/src/components/ui/button";
import { ReasonDialog, type Question } from "./parts";

/** Approve, reject and reverse buttons for a payment, and the dialog they share. */
export function usePaymentActions() {
  const approves = canApprove(useAppSelector(selectCurrentUser)?.role);
  const [decide, { isLoading }] = useDecidePaymentMutation();
  const [question, setQuestion] = useState<Question>();

  const actions = (payment: Payment) => {
    if (!approves) return null;
    const amount = money(payment.amount);
    if (payment.status === "pending") return (
      <div className="flex gap-2">
        <Button
          size="sm" disabled={isLoading}
          onClick={async () => {
            if (!confirm(`Approve ${amount}? It will count as received, and the buyer gets a receipt.`)) return;
            try {
              const { receiptNo } = await decide({ id: payment._id, action: "approve" }).unwrap();
              toast.success(`Approved. Receipt ${receiptNo}`);
            } catch (error) {
              toast.error(apiError(error, "Could not approve this payment. Try again."));
            }
          }}
        >
          Approve
        </Button>
        <Button size="sm" variant="outline" disabled={isLoading} onClick={() => setQuestion({
          title: "Reject Payment", button: "Reject Payment", done: "Payment rejected",
          text: `${amount} will not count as received.`,
          run: (reason) => decide({ id: payment._id, action: "reject", reason }).unwrap(),
        })}>Reject</Button>
      </div>
    );
    return payment.status === "approved" ? (
      <Button size="sm" variant="outline" disabled={isLoading} onClick={() => setQuestion({
        title: "Reverse Payment", button: "Reverse Payment", done: "Payment reversed",
        text: `${amount} will be taken off this deal. The payment stays on record.` +
          (payment.method === "online" ? " This does not send money back. Refund the card in Stripe." : ""),
        run: (reason) => decide({ id: payment._id, action: "reverse", reason }).unwrap(),
      })}>Reverse</Button>
    ) : null;
  };
  return { actions, dialog: <ReasonDialog question={question} onClose={() => setQuestion(undefined)} /> };
}
