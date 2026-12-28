"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { field, FormDialog, panel } from "@/src/components/leads/fields";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import type { DealState, Line, LineStatus, PaymentStatus } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money, showDay } from "@/src/utils/finance";

export const heading = "text-xl font-sans font-semibold text-haven-navy";

const green = "bg-emerald-50 text-emerald-700 border-emerald-200", red = "bg-red-50 text-red-700 border-red-200",
  amber = "bg-amber-50 text-amber-800 border-amber-200", blue = "bg-blue-50 text-blue-700 border-blue-200",
  plain = "bg-haven-mist text-haven-navy border-haven-navy/20";
const statuses: Record<DealState | LineStatus | PaymentStatus | "sold" | "available" | "reserved", [string, string]> = {
  current: ["On track", blue], paid: ["Paid", green], overdue: ["Overdue", red], cancelled: ["Cancelled", plain],
  partial: ["Part paid", amber], due: ["Due today", amber], upcoming: ["Upcoming", plain],
  pending: ["Waiting for approval", amber], approved: ["Approved", green], rejected: ["Rejected", red], reversed: ["Reversed", red],
  sold: ["Sold", green], available: ["Available", blue], reserved: ["Reserved", amber],
};
export const dealStates: Record<DealState, string> = {
  current: "On track", overdue: "Overdue", paid: "Paid in full", cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: string }) {
  const [label, color] = statuses[status as keyof typeof statuses] ?? [status, plain];
  return <Badge variant="outline" className={color}>{label}</Badge>;
}

export function Figures({ items }: { items: { label: string; value: string; note?: string; alert?: boolean }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, note, alert }) => (
        <div key={label} className={panel + " p-5"}>
          <dt className="text-sm text-haven-muted">{label}</dt>
          <dd className={"mt-1 text-2xl font-semibold wrap-anywhere " + (alert ? "text-red-700" : "text-haven-navy")}>{value}</dd>
          {note && <dd className="mt-1 text-sm text-haven-muted">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function PaidBar({ paid, total }: { paid: number; total: number }) {
  const percent = total ? Math.min(100, Math.floor((paid / total) * 100)) : 0;
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar" aria-label="Paid" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}
        className="h-2 flex-1 overflow-hidden rounded-full bg-haven-action/15"
      >
        <div className="h-full rounded-full bg-haven-action" style={{ width: percent + "%" }} />
      </div>
      <span className="text-sm text-haven-muted tabular-nums">{percent}% paid</span>
    </div>
  );
}

// In a narrow panel each row becomes a small card, with the heading of its column above every value (see .haven-table).
export function Table({ title, heads, children, empty, actions }: {
  title: string; heads: string[]; children: React.ReactNode[]; empty: string; actions?: React.ReactNode;
}) {
  return (
    <section className={panel + " p-5 sm:p-6"}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className={heading}>{title}</h2>
        {actions}
      </div>
      {!children.length ? <p className="text-sm text-haven-muted">{empty}</p> : (
        <div className="haven-table relative overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
          <table
            // The headings, for CSS to print above each value. A column without one holds buttons and takes the whole row.
            style={Object.fromEntries(heads.map((head, i) => head ? [`--head-${i + 1}`, JSON.stringify(head)] : [`--span-${i + 1}`, "1 / -1"])) as React.CSSProperties}
            className="w-full text-left text-sm text-haven-navy [&_td]:py-3 [&_td]:pr-4 [&_th]:pb-3 [&_th]:pr-4 [&_tr>*:last-child]:pr-0"
          >
            <thead>
              <tr className="whitespace-nowrap text-haven-muted">
                {heads.map((head) => <th key={head} scope="col" className="font-medium">{head || <span className="sr-only">Actions</span>}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-haven-navy/10 border-t border-haven-navy/10 [&_td]:align-top">{children}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
export const Amount = ({ children }: { children: number }) => <span className="whitespace-nowrap tabular-nums">{money(children)}</span>;

export const scheduleHeads = ["Installment", "Due date", "Amount", "Paid", "Remaining", "Status"];

export function ScheduleTable({ lines, onWaive }: { lines: Line[]; onWaive?: (line: Line) => void }) {
  return (
    <Table title="Installments" heads={scheduleHeads} empty="No installments.">
      {lines.map((line) => (
        <tr key={line.no}>
          <td className="min-w-32">{line.label}</td>
          <td className="whitespace-nowrap">{showDay(line.dueDate)}</td>
          <td><Amount>{line.amount}</Amount></td>
          <td><Amount>{line.paid}</Amount></td>
          <td><Amount>{line.remaining}</Amount></td>
          <td>
            <StatusBadge status={line.status} />
            {(line.lateFee > 0 || line.waived) && (
              <p className="mt-1 whitespace-nowrap text-haven-muted">
                {line.waived ? "Late fee waived" : "Late fee " + money(line.lateFee)}
                {line.lateFee > 0 && onWaive && (
                  <button className="ml-2 underline underline-offset-4 hover:text-haven-navy" onClick={() => onWaive(line)}>Waive</button>
                )}
              </p>
            )}
          </td>
        </tr>
      ))}
    </Table>
  );
}

export function DealLink({ id, children }: { id: string; children: React.ReactNode }) {
  return <Link href={"/admin/deals/" + id} className="font-semibold text-haven-navy wrap-anywhere hover:underline">{children}</Link>;
}

export interface Question { title: string; text: string; button: string; done: string; run: (reason: string) => Promise<unknown> }

// Every step that undoes money asks for a reason, which stays on record.
export function ReasonDialog({ question, onClose }: { question?: Question; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <FormDialog title={question?.title ?? ""} open={!!question} onClose={onClose}>
      {question && (
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            const reason = String(new FormData(event.currentTarget).get("reason")).trim();
            setBusy(true);
            try {
              await question.run(reason);
              toast.success(question.done);
              onClose();
            } catch (error) {
              toast.error(apiError(error, "That did not work. Try again."));
            } finally {
              setBusy(false);
            }
          }}
        >
          <p className="text-sm text-haven-muted">{question.text}</p>
          <div className="space-y-2">
            <Label htmlFor="reason">Reason *</Label>
            <Textarea id="reason" name="reason" required maxLength={500} className={field} />
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" disabled={busy} onClick={onClose}>Go Back</Button>
            <Button type="submit" disabled={busy}>{busy ? "Saving…" : question.button}</Button>
          </div>
        </form>
      )}
    </FormDialog>
  );
}
