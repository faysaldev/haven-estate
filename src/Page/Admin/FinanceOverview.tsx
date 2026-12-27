"use client";

import { useState } from "react";
import Link from "next/link";
import { ChartColumn, Download } from "lucide-react";
import { toast } from "sonner";
import { MonthChart } from "@/src/components/finance/MonthChart";
import { Amount, Figures, Table } from "@/src/components/finance/parts";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { FinanceSkeleton } from "@/src/components/dashboard/skeletons";
import { Choice, field, fresh, panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useExportFinanceMutation, useGetFinanceQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import type { Totals } from "@/src/types/finance.type";
import { apiError } from "@/src/utils/apiError";
import { downloadCsv, money, todayKey } from "@/src/utils/finance";

export const totalFigures = (totals: Totals) => [
  { label: "Total sales", value: money(totals.sales), note: `${totals.deals} deal${totals.deals === 1 ? "" : "s"}` },
  { label: "Received", value: money(totals.collected), note: totals.pending ? `${money(totals.pending)} waiting for approval` : undefined },
  { label: "Remaining", value: money(totals.remaining), note: totals.fees ? `${money(totals.fees)} late fees added` : undefined },
  { label: "Overdue", value: money(totals.overdue), alert: totals.overdue > 0,
    note: totals.kept ? `${money(totals.kept)} also held from cancelled deals` : undefined },
];

const projectHeads = ["Project", "Deals", "Sales", "Received", "Remaining", "Overdue"];

export default function FinanceOverview() {
  const { data, isFetching, refetch } = useGetFinanceQuery(undefined, fresh);
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={ChartColumn} title="Finance" description="What was sold, what came in, and who still owes" />
      {!data ? <PageState loading={isFetching} skeleton={<FinanceSkeleton title="By project" heads={projectHeads} />} message="Finance could not be loaded." onRetry={refetch} /> : (
        <>
          <Figures items={totalFigures(data.totals)} />
          <MonthChart months={data.months} />
          <Table title="By project" heads={projectHeads} empty="No deals yet.">
            {data.projects.map((row) => (
              <tr key={row._id}>
                <td className="min-w-40"><Link className="font-semibold hover:underline" href={"/admin/sold-projects/" + row._id}>{row.name}</Link></td>
                <td>{row.deals}</td>
                <td><Amount>{row.sales}</Amount></td>
                <td><Amount>{row.collected}</Amount></td>
                <td><Amount>{row.remaining}</Amount></td>
                <td className={row.overdue ? "font-medium text-red-700" : ""}><Amount>{row.overdue}</Amount></td>
              </tr>
            ))}
          </Table>
          <Table title="Who owes money" heads={["Customer", "Bought for", "Paid", "Remaining", "Overdue"]} empty="Nobody owes anything.">
            {data.customers.filter((row) => row.remaining > 0).slice(0, 50).map((row) => (
              <tr key={row._id}>
                <td className="min-w-40">{row.name}<p className="text-haven-muted">{row.phone}</p></td>
                <td><Amount>{row.sales}</Amount></td>
                <td><Amount>{row.collected}</Amount></td>
                <td><Amount>{row.remaining}</Amount></td>
                <td className={row.overdue ? "font-medium text-red-700" : ""}><Amount>{row.overdue}</Amount></td>
              </tr>
            ))}
          </Table>
          <Table title="Agent commissions" heads={["Agent", "Deals", "Sales", "Commission", "Earned so far"]} empty="No deals have an agent yet.">
            {data.agents.map((row) => (
              <tr key={row._id}>
                <td className="min-w-32">{row.name}</td>
                <td>{row.deals}</td>
                <td><Amount>{row.sales}</Amount></td>
                <td><Amount>{row.commission}</Amount></td>
                <td><Amount>{row.earned}</Amount></td>
              </tr>
            ))}
          </Table>
          <Export />
        </>
      )}
    </div>
  );
}

function Export() {
  const [type, setType] = useState("payments");
  const [load, { isLoading }] = useExportFinanceMutation();
  return (
    <form
      className={panel + " flex flex-wrap items-end gap-4 p-5 sm:p-6"}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const day = (key: string) => String(form.get(key) ?? "") || undefined;
        try {
          const rows = await load({ type, from: day("from"), to: day("to") }).unwrap();
          if (!rows.length) toast.error("There is nothing to export for these dates.");
          else downloadCsv(`haven-${type}-${todayKey()}.csv`, rows);
        } catch (error) {
          toast.error(apiError(error, "Could not export. Try again."));
        }
      }}
    >
      <div className="space-y-2">
        <Label>Export</Label>
        <Choice label="Export" value={type} onChange={setType} options={{ payments: "Payments", installments: "Installments", deals: "All deals" }} />
      </div>
      {type !== "deals" && ["from", "to"].map((name) => (
        <div key={name} className="space-y-2">
          <Label htmlFor={"export-" + name} className="capitalize">{name}</Label>
          <Input id={"export-" + name} name={name} type="date" className={field} />
        </div>
      ))}
      <Button type="submit" variant="outline" disabled={isLoading}><Download /> {isLoading ? "Preparing…" : "Download for Excel"}</Button>
    </form>
  );
}
