"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Wallet } from "lucide-react";
import { Amount, DealLink, StatusBadge, Table } from "@/src/components/finance/parts";
import { usePaymentActions } from "@/src/components/finance/usePaymentActions";
import { Facts } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { FactsSkeleton, TableSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { fresh } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import { useGetPaymentQuery, useGetPaymentsQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import { methodLabels, type PaymentStatus, type PaymentWithDeal } from "@/src/types/finance.type";
import { money, showDay, unitName } from "@/src/utils/finance";

const views: Record<PaymentStatus, string> = { pending: "Waiting", approved: "Approved", rejected: "Rejected", reversed: "Reversed" };

const heads = ["Customer", "Received", "Amount", "Method", ""];

export default function PaymentsManagement() {
  const [status, setStatus] = useState<PaymentStatus>("pending");
  const [page, setPage] = useState(1);
  const { currentData, isFetching, refetch } = useGetPaymentsQuery({ status, page, limit: 15 }, fresh);
  const { actions, dialog } = usePaymentActions();
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Wallet} title="Payments" description="Money counts as received once it is approved"
        count={{ label: views[status], value: currentData?.pagination.totalItems }} loading={isFetching}
      />
      <div role="group" aria-label="Show" className="flex w-fit flex-wrap gap-1 rounded-2xl bg-white p-1 border border-haven-navy/10">
        {(Object.keys(views) as PaymentStatus[]).map((name) => (
          <Button
            key={name} size="sm" className="rounded-full" variant={status === name ? "default" : "ghost"} aria-pressed={status === name}
            onClick={() => { setStatus(name); setPage(1); }}
          >
            {views[name]}
          </Button>
        ))}
      </div>
      {!currentData ? <PageState loading={isFetching} skeleton={<TableSkeleton title={views[status] + " payments"} heads={heads} />} message="Payments could not be loaded." onRetry={refetch} /> : (
        <Table
          title={views[status] + " payments"} heads={heads}
          empty={status === "pending" ? "Nothing is waiting for approval." : "None yet."}
        >
          {currentData.data.map((payment) => (
            <tr key={payment._id}>
              <td className="min-w-44">
                {payment.deal ? <DealLink id={payment.deal._id}>{payment.deal.customer?.name ?? payment.deal.number}</DealLink> : "Deal removed"}
                <p className="text-haven-muted">{unitName(payment.deal?.property)}</p>
              </td>
              <td className="whitespace-nowrap">{showDay(payment.receivedOn)}</td>
              <td><Amount>{payment.amount}</Amount></td>
              <td className="min-w-40 wrap-anywhere">
                {methodLabels[payment.method]}{payment.reference && " · " + payment.reference}
                <p className="text-haven-muted">{payment.reason ?? (payment.recordedBy ? "Recorded by " + payment.recordedBy.name : "Paid by the buyer")}</p>
              </td>
              <td>
                <div className="flex items-center justify-end gap-3">
                  {payment.receiptNo && <Link className="whitespace-nowrap underline underline-offset-4" href={"/receipts/" + payment._id}>{payment.receiptNo}</Link>}
                  {actions(payment)}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
      <LinkedPayment actions={actions} />
      {dialog}
    </div>
  );
}

// A notification opens its payment here with ?open=<id>, whatever its status is by now.
function LinkedPayment({ actions }: { actions: (payment: PaymentWithDeal) => React.ReactNode }) {
  const id = useSearchParams().get("open");
  const pathname = usePathname();
  const router = useRouter();
  const { data: payment, isFetching, isError, refetch } = useGetPaymentQuery(id ?? "", { ...fresh, skip: !id });
  const shown = payment && (!id || payment._id === id) ? payment : undefined;
  return (
    <Drawer
      open={!!id} onClose={() => router.replace(pathname, { scroll: false })} title={shown ? money(shown.amount) : "Payment"}
      subtitle={shown && <StatusBadge status={shown.status} />} footer={shown && actions(shown)}
    >
      {!shown || isError ? <PageState loading={isFetching} skeleton={<FactsSkeleton />} message="This payment could not be loaded." onRetry={refetch} /> : (
        <>
          <Facts items={[
            ["Customer", shown.deal?.customer?.name ?? "Not known"],
            ["Unit", unitName(shown.deal?.property)],
            ["Deal", shown.deal ? <DealLink id={shown.deal._id}>{shown.deal.number}</DealLink> : "Deal removed"],
            ["Received on", showDay(shown.receivedOn)],
            ["Method", methodLabels[shown.method]],
            ["Reference", shown.reference || "None"],
            ["Recorded by", shown.recordedBy?.name ?? "Paid by the buyer"],
            ["Receipt", shown.receiptNo ? <Link className="underline underline-offset-4" href={"/receipts/" + shown._id}>{shown.receiptNo}</Link> : shown.status === "pending" ? "After approval" : "None"],
          ]} />
          {(shown.reason || shown.note) && <p className="rounded-xl bg-haven-mist p-4 text-sm whitespace-pre-line wrap-anywhere">{shown.reason || shown.note}</p>}
        </>
      )}
    </Drawer>
  );
}
