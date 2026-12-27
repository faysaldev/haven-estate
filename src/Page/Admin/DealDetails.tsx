"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Ban, FileUp, Plus } from "lucide-react";
import { toast } from "sonner";
import { PaymentForm } from "@/src/components/finance/PaymentForm";
import { Amount, Figures, heading, PaidBar, ReasonDialog, ScheduleTable, StatusBadge, Table, type Question } from "@/src/components/finance/parts";
import { usePaymentActions } from "@/src/components/finance/usePaymentActions";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { DealSkeleton } from "@/src/components/dashboard/skeletons";
import { ContactLinks, FormDialog, fresh, panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import {
  useAddDealDocumentMutation, useCancelDealMutation, useGetDealQuery, useOpenDealDocumentMutation, useWaiveFeeMutation,
} from "@/src/redux/features/Admin/Finance/financeApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { methodLabels, type DealFull } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money, showDay, unitName } from "@/src/utils/finance";
import { canApprove, isManager } from "@/src/utils/roles";

const paymentHeads = ["Received", "Amount", "Method", "Status", ""];

export default function DealDetails({ id }: { id: string }) {
  const { data: deal, isFetching, error, refetch } = useGetDealQuery(id, fresh);
  const role = useAppSelector(selectCurrentUser)?.role;
  const manages = isManager(role), finance = manages || canApprove(role);
  const [recording, setRecording] = useState(false);
  const [question, setQuestion] = useState<Question>();
  const [cancel] = useCancelDealMutation();
  const [waive] = useWaiveFeeMutation();
  const payments = usePaymentActions();

  const back = (
    <Link href="/admin/deals" className="inline-flex items-center gap-2 text-sm text-haven-muted hover:text-haven-navy">
      <ArrowLeft className="size-4" /> All deals
    </Link>
  );
  if (!deal || (error && "status" in error && error.status === 404)) return (
    <div className="space-y-6">
      {back}
      <PageState loading={isFetching} skeleton={<DealSkeleton payments={paymentHeads} />} message="This deal was not found, or it belongs to someone else." onRetry={refetch} />
    </div>
  );
  const { statement } = deal;
  const active = deal.status === "active";

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      {back}
      <header className={panel + " flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center"}>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-sans font-bold text-haven-navy wrap-anywhere">{deal.customer?.name ?? "Customer removed"}</h1>
            <StatusBadge status={statement.state} />
          </div>
          <p className="text-haven-navy wrap-anywhere">{unitName(deal.property)}</p>
          <ContactLinks phone={deal.customer?.phone} email={deal.customer?.email} />
          {deal.cancelReason && <p className="text-sm text-haven-muted">Cancelled: {deal.cancelReason}</p>}
        </div>
        {active && (
          <div className="flex flex-wrap gap-3">
            {finance && statement.remaining > statement.pending && <Button onClick={() => setRecording(true)}><Plus /> Record Payment</Button>}
            {manages && (
              <Button variant="outline" onClick={() => setQuestion({
                title: "Cancel Deal", button: "Cancel Deal", done: "Deal cancelled",
                text: "The unit goes back on sale. Payments stay on record, and refunds are made outside this app. This cannot be undone.",
                run: (reason) => cancel({ id, reason }).unwrap(),
              })}><Ban /> Cancel Deal</Button>
            )}
          </div>
        )}
      </header>

      <Figures items={[
        { label: "Final price", value: money(statement.total), note: deal.discount ? `${money(deal.discount)} discount` : undefined },
        { label: "Paid", value: money(statement.paid), note: statement.pending ? `${money(statement.pending)} waiting for approval` : undefined },
        { label: "Remaining", value: money(statement.remaining), note: statement.fees ? `${money(statement.fees)} late fees added` : undefined },
        { label: "Overdue", value: money(statement.overdue), alert: statement.overdue > 0,
          note: statement.overpaid ? `Overpaid by ${money(statement.overpaid)}` : statement.next && `Next: ${money(statement.next.amount)} on ${showDay(statement.next.dueDate)}` },
      ]} />
      <div className={panel + " p-5"}><PaidBar paid={statement.paid} total={statement.total} /></div>

      <ScheduleTable
        lines={statement.lines}
        onWaive={active && canApprove(role) ? (line) => setQuestion({
          title: "Waive Late Fee", button: "Waive Fee", done: "Late fee waived",
          text: `${money(line.lateFee)} for ${line.label} will no longer be owed.`,
          run: (reason) => waive({ id, no: line.no, reason }).unwrap(),
        }) : undefined}
      />

      <Table title="Payments" heads={paymentHeads} empty="No payments yet.">
        {deal.payments.map((payment) => (
          <tr key={payment._id}>
            <td className="whitespace-nowrap">{showDay(payment.receivedOn)}</td>
            <td><Amount>{payment.amount}</Amount></td>
            <td className="wrap-anywhere">
              {methodLabels[payment.method]}{payment.reference && " · " + payment.reference}
              <p className="text-haven-muted">{[payment.recordedBy && "Recorded by " + payment.recordedBy.name, payment.note].filter(Boolean).join(" · ")}</p>
            </td>
            <td>
              <StatusBadge status={payment.status} />
              <p className="mt-1 text-haven-muted wrap-anywhere">
                {[(payment.reversedBy ?? payment.decidedBy)?.name, payment.reason].filter(Boolean).join(": ")}
              </p>
            </td>
            <td>
              <div className="flex flex-wrap items-center justify-end gap-3">
                {payment.receiptNo && <Link className="whitespace-nowrap underline underline-offset-4" href={"/receipts/" + payment._id}>{payment.receiptNo}</Link>}
                {payments.actions(payment)}
              </div>
            </td>
          </tr>
        ))}
      </Table>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <section className={panel + " space-y-4 p-5 sm:p-6"}>
          <h2 className={heading}>Details</h2>
          <dl className="space-y-3 text-sm">
            {([
              ["Deal", deal.number],
              ["Price before discount", money(deal.price)],
              ["Sold by", deal.agent?.name ?? "No one"],
              ...(deal.agent ? [["Commission", `${deal.commissionRate}% · ${money(statement.commission.earned)} earned of ${money(statement.commission.total)}`]] : []),
              ["Late fee", deal.lateFee ? `${money(deal.lateFee)} per installment, after ${deal.graceDays} days` : "None"],
              ["Notes", deal.notes || "None"],
            ]).map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="shrink-0 text-haven-muted">{label}</dt>
                <dd className="whitespace-pre-line text-right text-haven-navy wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        {finance && <Documents deal={deal} />}
      </div>

      {payments.dialog}
      <ReasonDialog question={question} onClose={() => setQuestion(undefined)} />
      <FormDialog title="Record Payment" open={recording} onClose={() => setRecording(false)}>
        <PaymentForm deal={deal} onDone={() => setRecording(false)} />
      </FormDialog>
    </div>
  );
}

function Documents({ deal }: { deal: DealFull }) {
  const [add, { isLoading }] = useAddDealDocumentMutation();
  const [getLink] = useOpenDealDocumentMutation();
  return (
    <section className={panel + " space-y-4 p-5 sm:p-6"}>
      <div className="flex items-center justify-between gap-3">
        <h2 className={heading}>Documents</h2>
        <Button asChild size="sm" variant="outline">
          <label className={isLoading ? "pointer-events-none opacity-50" : "cursor-pointer focus-within:ring-2"}>
            <FileUp /> {isLoading ? "Uploading…" : "Add File"}
            <input
              type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" disabled={isLoading}
              onChange={async (event) => {
                const field = event.currentTarget, file = field.files?.[0];
                if (!file) return;
                if (file.size > 4 * 1024 * 1024) toast.error("Choose a file smaller than 4 MB.");
                else try {
                  await add({ id: deal._id, file }).unwrap();
                  toast.success("File added");
                } catch (error) {
                  toast.error(apiError(error, "Could not add this file. Try again."));
                }
                field.value = "";
              }}
            />
          </label>
        </Button>
      </div>
      {!deal.documents.length && <p className="text-sm text-haven-muted">No files yet. Add contracts as PDF, JPG or PNG. Only staff can open them.</p>}
      <ul className="space-y-2 text-sm">
        {deal.documents.map((document) => (
          <li key={document._id}>
            <button
              className="text-left text-haven-navy underline underline-offset-4 wrap-anywhere"
              onClick={async () => {
                // Open the tab during the click, or the browser blocks it.
                const tab = window.open("", "_blank");
                if (tab) tab.opener = null;
                try {
                  const { url } = await getLink({ id: deal._id, document: document._id }).unwrap();
                  if (tab) tab.location.href = url;
                  else window.location.assign(url);
                } catch (error) {
                  tab?.close();
                  toast.error(apiError(error, "Could not open this file. Try again."));
                }
              }}
            >
              {document.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
