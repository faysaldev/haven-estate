"use client";

import { ArrowLeft, Printer } from "lucide-react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { ReceiptSkeleton } from "@/src/components/dashboard/skeletons";
import { fresh, panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { useGetReceiptQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import { methodLabels } from "@/src/types/finance.type";
import { money, showDay, unitName } from "@/src/utils/finance";

export default function ReceiptPage({ id }: { id: string }) {
  const { data: payment, isFetching, refetch } = useGetReceiptQuery(id, fresh);
  const router = useRouter();
  return (
    <main className="min-h-dvh bg-haven-mist p-4 sm:p-10 print:min-h-0 print:bg-white print:p-0">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex flex-wrap justify-between gap-3 print:hidden">
          <Button variant="outline" onClick={() => router.back()}><ArrowLeft /> Back</Button>
          {payment && <Button onClick={() => window.print()}><Printer /> Print or Save as PDF</Button>}
        </div>
        {!payment ? <PageState loading={isFetching} skeleton={<ReceiptSkeleton />} message="This receipt was not found." onRetry={refetch} /> : (
          <article className={panel + " space-y-8 p-6 sm:p-10 print:border-0"}>
            <header className="flex flex-wrap items-start justify-between gap-4">
              <BrandLogo className="w-48" />
              <div className="sm:text-right">
                <h1 className="text-xl font-semibold text-haven-navy">Payment Receipt</h1>
                <p className="text-haven-muted">{payment.receiptNo}</p>
              </div>
            </header>
            {payment.status === "reversed" && (
              <p className="rounded-xl border border-red-200 bg-red-50 p-4 font-medium text-red-700">This payment was reversed. This receipt is no longer valid.</p>
            )}
            <div>
              <p className="text-sm text-haven-muted">Amount received</p>
              <p className="text-3xl font-semibold text-haven-navy">{money(payment.amount)}</p>
            </div>
            <dl className="space-y-3 border-t border-haven-navy/10 pt-6">
              {([
                ["Received from", payment.deal?.customer?.name],
                ["Phone", payment.deal?.customer?.phone],
                ["For", unitName(payment.deal?.property)],
                ["Deal", payment.deal?.number],
                ["Received on", showDay(payment.receivedOn)],
                ["Method", methodLabels[payment.method]],
                ["Reference", payment.reference],
              ] as const).filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6">
                  <dt className="text-haven-muted">{label}</dt>
                  <dd className="text-right font-medium text-haven-navy wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        )}
      </div>
    </main>
  );
}
