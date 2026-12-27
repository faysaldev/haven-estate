"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, BadgeCheck } from "lucide-react";
import { MonthChart } from "@/src/components/finance/MonthChart";
import { Amount, DealLink, Figures, PaidBar, StatusBadge, Table } from "@/src/components/finance/parts";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { FinanceSkeleton, SoldProjectsSkeleton } from "@/src/components/dashboard/skeletons";
import { Choice, fresh, panel } from "@/src/components/leads/fields";
import { Badge } from "@/src/components/ui/badge";
import { useGetProjectFinanceQuery, useGetSoldProjectsQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import { money, showDay } from "@/src/utils/finance";
import { totalFigures } from "./FinanceOverview";

const SoldOut = () => <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Sold out</Badge>;

export default function SoldProjects() {
  const { data, isFetching, refetch } = useGetSoldProjectsQuery(undefined, fresh);
  const [show, setShow] = useState("all");
  const list = data?.projects.filter((project) => show === "all" || project.soldOut === (show === "sold_out"));
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={BadgeCheck} title="Sold Projects" description="Units sold and money received, project by project"
        count={{ label: "Sold Out", value: data?.projects.filter((project) => project.soldOut).length }} loading={isFetching}
      />
      <Choice label="Show" value={show} onChange={setShow} options={{ all: "All with sales", sold_out: "Sold out", selling: "Still selling" }} />
      {!data || !list ? <PageState loading={isFetching} skeleton={<SoldProjectsSkeleton />} message="Projects could not be loaded." onRetry={refetch} /> : (
        <>
          {!list.length && <p className={panel + " p-16 text-center text-haven-muted"}>No projects here yet.</p>}
          <ul className="grid gap-4 xl:grid-cols-2">
            {list.map((project) => (
              <li key={project._id} className={panel + " space-y-4 p-5 sm:p-6"}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={"/admin/sold-projects/" + project._id} className="text-xl font-semibold text-haven-navy wrap-anywhere hover:underline">{project.name}</Link>
                    <p className="text-sm text-haven-muted">{project.location} · {project.units.sold} of {project.totalUnits} units sold</p>
                  </div>
                  {project.soldOut && <SoldOut />}
                </div>
                <PaidBar paid={project.collected} total={project.sales} />
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  {([["Sales", project.sales], ["Received", project.collected], ["Remaining", project.remaining], ["Overdue", project.overdue]] as const)
                    .map(([label, amount]) => (
                      <div key={label}>
                        <dt className="text-haven-muted">{label}</dt>
                        <dd className={"font-medium " + (label === "Overdue" && amount ? "text-red-700" : "text-haven-navy")}>{money(amount)}</dd>
                      </div>
                    ))}
                </dl>
              </li>
            ))}
          </ul>
          {data.other && show === "all" && (
            <p className={panel + " p-5 text-sm text-haven-navy"}>
              <Link className="font-semibold hover:underline" href="/admin/sold-projects/none">Units outside a project</Link>
              {`: ${money(data.other.collected)} received, ${money(data.other.remaining)} remaining`}
            </p>
          )}
        </>
      )}
    </div>
  );
}

const unitHeads = ["Unit", "Status", "Buyer", "Price", "Paid", "Remaining", "Next due"];

export function SoldProjectDetails({ id }: { id: string }) {
  const { data, isFetching, refetch } = useGetProjectFinanceQuery(id, fresh);
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <Link href="/admin/sold-projects" className="inline-flex items-center gap-2 text-sm text-haven-muted hover:text-haven-navy">
        <ArrowLeft className="size-4" /> All sold projects
      </Link>
      {!data ? <PageState loading={isFetching} skeleton={<FinanceSkeleton header title="Units and buyers" heads={unitHeads} />} message="This project was not found." onRetry={refetch} /> : (
        <>
          <header className={panel + " p-5 sm:p-6"}>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-sans font-bold text-haven-navy wrap-anywhere">{data.name}</h1>
              {data.soldOut && <SoldOut />}
            </div>
            {data.location && <p className="mt-1 text-haven-muted">{data.location}</p>}
          </header>
          <Figures items={totalFigures(data.totals)} />
          <MonthChart months={data.months} />
          <Table title="Units and buyers" heads={unitHeads} empty="No units listed.">
            {data.units.map(({ deal, ...unit }) => (
              <tr key={unit._id}>
                <td className="min-w-24">{unit.unitNumber || unit.title}</td>
                <td><StatusBadge status={unit.availability} /></td>
                <td className="min-w-36">{deal ? <DealLink id={deal._id}>{deal.customer?.name ?? deal.number}</DealLink>
                  : <span className="text-haven-muted">{unit.availability === "sold" ? "No deal recorded" : "None"}</span>}</td>
                {deal ? (
                  <>
                    <td><Amount>{deal.total}</Amount></td>
                    <td><Amount>{deal.paid}</Amount></td>
                    <td><Amount>{deal.remaining}</Amount></td>
                    <td className={"whitespace-nowrap " + (deal.state === "overdue" ? "font-medium text-red-700" : "")}>
                      {deal.next ? showDay(deal.next.dueDate) : deal.remaining ? "Late fees" : "Paid in full"}
                    </td>
                  </>
                ) : <td colSpan={4} />}
              </tr>
            ))}
          </Table>
          {data.cancelled.length > 0 && (
            <Table title="Cancelled deals" heads={["Deal", "Customer", "Payments held"]} empty="">
              {data.cancelled.map((deal) => (
                <tr key={deal._id}>
                  <td><DealLink id={deal._id}>{deal.number}</DealLink></td>
                  <td>{deal.customer?.name}</td>
                  <td><Amount>{deal.paid}</Amount></td>
                </tr>
              ))}
            </Table>
          )}
        </>
      )}
    </div>
  );
}
