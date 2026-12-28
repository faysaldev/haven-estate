"use client";

import { useState } from "react";
import { FileText, Plus } from "lucide-react";
import { DealForm } from "@/src/components/finance/DealForm";
import { DealLink, dealStates, PaidBar, StatusBadge } from "@/src/components/finance/parts";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { CardListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Choice, FormDialog, fresh, panel, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { useGetDealsQuery } from "@/src/redux/features/Admin/Finance/financeApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { DealState } from "@/src/types/finance.type";
import { money, showDay, unitName } from "@/src/utils/finance";
import { isManager } from "@/src/utils/roles";

export default function DealsManagement() {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("all");
  const [adding, setAdding] = useState(false);
  const { currentData, isFetching, refetch } = useGetDealsQuery(
    { page, limit: 10, search: search || undefined, ...(state !== "all" && { state: state as DealState }) }, fresh);

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={FileText} title="Deals" description="Every unit sold, and what is still owed"
        count={{ label: "Deals", value: currentData?.pagination.totalItems }} loading={isFetching}
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchBox label="Search deal, customer or unit" value="" onSearch={(text) => { setSearch(text); setPage(1); }} />
        <Choice label="Status" value={state} options={{ all: "All deals", ...dealStates }} onChange={(value) => { setState(value); setPage(1); }} />
        {manages && <Button className="sm:ml-auto" onClick={() => setAdding(true)}><Plus /> New Deal</Button>}
      </div>
      {!currentData ? (
        <PageState loading={isFetching} skeleton={<CardListSkeleton />} message="Deals could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>
          {search || state !== "all" ? "No deals match." : manages ? "No deals yet. Add one when a customer buys a unit." : "None of your sales have a deal yet."}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {currentData.data.map((deal) => (
            <li key={deal._id} className={panel + " grid gap-4 p-5 xl:grid-cols-[1fr_16rem_14rem] xl:items-center"}>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <DealLink id={deal._id}>{deal.customer?.name ?? "Customer removed"}</DealLink>
                  <StatusBadge status={deal.state} />
                </div>
                <p className="text-sm text-haven-navy wrap-anywhere">{unitName(deal.property)}</p>
                <p className="text-sm text-haven-muted">{deal.number}{deal.agent && " · " + deal.agent.name}</p>
              </div>
              <div className="space-y-1.5 text-sm">
                <p className="text-haven-navy">{money(deal.paid)} of {money(deal.total)}</p>
                <PaidBar paid={deal.paid} total={deal.total} />
              </div>
              <div className="text-sm xl:text-right">
                {deal.overdue > 0 && <p className="font-medium text-red-700">{money(deal.overdue)} overdue</p>}
                {deal.next
                  ? <p className="text-haven-muted">{money(deal.next.amount)} due {showDay(deal.next.dueDate)}</p>
                  : <p className="text-haven-muted">{deal.state === "cancelled" ? "Closed" : deal.remaining ? "Late fees unpaid" : "Nothing left to pay"}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
      <FormDialog title="New Deal" open={adding} onClose={() => setAdding(false)} wide>
        <DealForm onCancel={() => setAdding(false)} />
      </FormDialog>
    </div>
  );
}
