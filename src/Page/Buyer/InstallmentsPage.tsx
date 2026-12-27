"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ReceiptText } from "lucide-react";
import { toast } from "sonner";
import { Amount, Figures, heading, PaidBar, ScheduleTable, StatusBadge, Table } from "@/src/components/finance/parts";
import { useLinkedItem } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { DealSkeleton } from "@/src/components/dashboard/skeletons";
import { field, fresh, panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useCheckInstallmentQuery, useGetMyDealsQuery, usePayInstallmentMutation } from "@/src/redux/features/Admin/Finance/financeApi";
import { methodLabels, type MyDeal } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { money, showDay, unitName } from "@/src/utils/finance";

// The most a card can pay at once.
const onlineMax = 999999.99;

const paymentHeads = ["Date", "Amount", "Method", "Status", "Receipt"];

export default function InstallmentsPage() {
  const { data, isFetching, refetch } = useGetMyDealsQuery(undefined, fresh);
  const session = useSearchParams().get("session_id") ?? "";
  // A new object each time, so the same notification can scroll there again.
  const [linked, setLinked] = useState<{ deal: string }>();
  useLinkedItem((id) => ({
    unwrap: async () => {
      const deal = (await refetch().unwrap()).find(({ _id, payments }) => _id === id || payments.some((payment) => payment._id === id));
      if (!deal) throw new Error("Not found");
      return deal;
    },
  }), (deal) => setLinked({ deal: deal._id }));
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={ReceiptText} title="My Installments" description="What you bought, what you paid, and what is next" />
      {/^cs_[a-zA-Z0-9_]+$/.test(session) && <PaymentResult session={session} onPaid={refetch} />}
      {!data ? <PageState loading={isFetching} skeleton={<DealSkeleton payments={paymentHeads} />} message="Your installments could not be loaded." onRetry={refetch} />
        : !data.length ? (
          <p className={panel + " p-16 text-center text-haven-muted"}>
            You have no installments yet. Deals appear here when our office uses the same email as your account.
          </p>
        ) : data.map((deal) => <Deal key={deal._id} deal={deal} linked={linked?.deal === deal._id ? linked : undefined} />)}
    </div>
  );
}

function PaymentResult({ session, onPaid }: { session: string; onPaid: () => void }) {
  const { currentData, isFetching, refetch } = useCheckInstallmentQuery(session, fresh);
  const paid = currentData?.paid;
  useEffect(() => {
    if (paid) onPaid();
  }, [paid, onPaid]);
  return (
    <div role="status" className={panel + " p-5 text-haven-navy"}>
      {isFetching ? "Checking your payment…"
        : paid ? `Thank you. We received ${money(currentData.amount!)}.`
        : (
          <>
            We could not confirm your payment yet. Check again before paying a second time.
            <button className="ml-2 underline underline-offset-4" onClick={() => refetch()}>Check again</button>
          </>
        )}
    </div>
  );
}

function Deal({ deal, linked }: { deal: MyDeal; linked?: object }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (linked) box.current?.scrollIntoView();
  }, [linked]);
  const { statement } = deal;
  const left = Math.round((statement.remaining - statement.pending) * 100) / 100;
  return (
    <article ref={box} className="scroll-mt-20 space-y-4">
      <header className={panel + " space-y-4 p-5 sm:p-6"}>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className={heading + " wrap-anywhere"}>{unitName(deal.property)}</h2>
          <StatusBadge status={statement.state} />
          <span className="text-sm text-haven-muted">{deal.number}</span>
        </div>
        <PaidBar paid={statement.paid} total={statement.total} />
        {left > 0 && <PayForm id={deal._id} left={left} next={statement.next?.amount} />}
      </header>
      <Figures items={[
        { label: "Price", value: money(statement.total) },
        { label: "Paid", value: money(statement.paid), note: statement.pending ? `${money(statement.pending)} being checked` : undefined },
        { label: "Remaining", value: money(statement.remaining), note: statement.fees ? `${money(statement.fees)} late fees added` : undefined },
        statement.overdue
          ? { label: "Overdue", value: money(statement.overdue), alert: true }
          : { label: "Next payment", value: statement.next ? money(statement.next.amount) : "None", note: statement.next && "Due " + showDay(statement.next.dueDate) },
      ]} />
      <ScheduleTable lines={statement.lines} />
      <Table title="Payments" heads={paymentHeads} empty="No payments yet.">
        {deal.payments.map((payment) => (
          <tr key={payment._id}>
            <td className="whitespace-nowrap">{showDay(payment.receivedOn)}</td>
            <td><Amount>{payment.amount}</Amount></td>
            <td className="whitespace-nowrap">{methodLabels[payment.method]}</td>
            <td><StatusBadge status={payment.status} /></td>
            <td>{payment.receiptNo ? <Link className="whitespace-nowrap underline underline-offset-4" href={"/receipts/" + payment._id}>{payment.receiptNo}</Link> : "Not yet"}</td>
          </tr>
        ))}
      </Table>
    </article>
  );
}

function PayForm({ id, left, next }: { id: string; left: number; next?: number }) {
  const [pay, { isLoading }] = usePayInstallmentMutation();
  const [leaving, setLeaving] = useState(false);
  const max = Math.min(left, onlineMax);
  return (
    <form
      className="flex flex-wrap items-end gap-3"
      onSubmit={async (event) => {
        event.preventDefault();
        const amount = Number(new FormData(event.currentTarget).get("amount"));
        try {
          const checkout = new URL((await pay({ id, amount }).unwrap()).url);
          if (checkout.origin !== "https://checkout.stripe.com") throw new Error("Unexpected checkout address");
          setLeaving(true);
          window.location.assign(checkout.href);
        } catch (error) {
          toast.error(apiError(error, "Online payment is not available now. Try again, or pay at our office."));
        }
      }}
    >
      <div className="space-y-2">
        <Label htmlFor={"pay-" + id}>Pay by card (BDT)</Label>
        <Input
          id={"pay-" + id} name="amount" type="number" step="0.01" min={Math.min(100, left)} max={max} required inputMode="decimal"
          defaultValue={Math.min(next ?? left, max)} className={field}
        />
      </div>
      <Button type="submit" disabled={isLoading || leaving}>{isLoading || leaving ? "Opening checkout…" : "Pay Online"}</Button>
    </form>
  );
}
