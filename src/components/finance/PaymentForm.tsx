"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Choice, field } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useRecordPaymentMutation } from "@/src/redux/features/Admin/Finance/financeApi";
import { methodLabels, type DealFull, type Method } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money, todayKey } from "@/src/utils/finance";

// The website records online payments by itself.
const officeMethods = { cash: methodLabels.cash, cheque: methodLabels.cheque, bank: methodLabels.bank };

export function PaymentForm({ deal, onDone }: { deal: DealFull; onDone: () => void }) {
  const [record, { isLoading }] = useRecordPaymentMutation();
  const [method, setMethod] = useState<Method>("bank");
  const { remaining, pending, next } = deal.statement;
  const left = Math.round((remaining - pending) * 100) / 100;
  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const text = (key: string) => String(form.get(key) ?? "").trim();
        try {
          await record({
            deal: deal._id, method, amount: Number(text("amount")), receivedOn: text("receivedOn"),
            reference: text("reference"), note: text("note"),
          }).unwrap();
          toast.success("Payment recorded. It is waiting for approval.");
          onDone();
        } catch (error) {
          toast.error(apiError(error, "Could not record this payment. Try again."));
        }
      }}
    >
      <p className="text-sm text-haven-muted">{money(left)} is left to record. Oldest installments are covered first.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="payment-amount">Amount (BDT) *</Label>
          <Input id="payment-amount" name="amount" type="number" step="0.01" min="0.01" max={left} required inputMode="decimal"
            defaultValue={Math.min(next?.amount ?? left, left)} className={field} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="payment-date">Received on *</Label>
          <Input id="payment-date" name="receivedOn" type="date" required max={todayKey()} defaultValue={todayKey()} className={field} />
        </div>
        <div className="space-y-2">
          <Label>Method</Label>
          <Choice label="Method" value={method} options={officeMethods} onChange={(value) => setMethod(value as Method)} className="w-full" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="payment-reference">{method === "cheque" ? "Cheque number *" : method === "bank" ? "Bank reference *" : "Reference"}</Label>
          <Input id="payment-reference" name="reference" maxLength={120} required={method !== "cash"} className={field} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="payment-note">Note</Label>
        <Input id="payment-note" name="note" maxLength={1000} className={field} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" disabled={isLoading} onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Record Payment"}</Button>
      </div>
    </form>
  );
}
