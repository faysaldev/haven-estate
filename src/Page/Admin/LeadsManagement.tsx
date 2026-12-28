"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { format, formatDistanceToNow } from "date-fns";
import { Columns3, List, Plus, UserSearch } from "lucide-react";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { Loading } from "@/src/components/ui/skeleton";
import { CardListSkeleton, LeadCardsSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Choice, ContactLinks, FormDialog, fresh, LeadLink, panel, SearchBox, StageBadge } from "@/src/components/leads/fields";
import { LeadForm } from "@/src/components/leads/LeadForm";
import { useLeadStage } from "@/src/components/leads/useLeadStage";
import { Button } from "@/src/components/ui/button";
import { useGetLeadsQuery, useGetLeadStaffQuery, type LeadFilters } from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { sourceLabels, stageLabels, type Lead, type Stage } from "@/src/types/lead.type";
import { isManager } from "@/src/utils/roles";

const stages = Object.keys(stageLabels) as Stage[];
const ago = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true });
type Move = (lead: Lead, stage: Stage) => void;

export default function LeadsManagement() {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const { data: staff } = useGetLeadStaffQuery(undefined, { skip: !manages });
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [adding, setAdding] = useState(false);
  const { move, dialog, busy } = useLeadStage();

  // Filters live in the address, so they survive opening a lead and going back.
  const get = (key: string) => params.get(key) || undefined;
  const view = get("view") === "board" ? "board" : "list";
  const filters: LeadFilters = { search: get("search"), source: get("source"), assignedTo: get("assignedTo") };
  const { data: total, isFetching: counting } = useGetLeadsQuery({ ...filters, page: 1, limit: 1 }, fresh);
  const change = (changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries({ page: "", ...changes }))
      if (value && value !== "all") next.set(key, value);
      else next.delete(key);
    router.replace(pathname + (next.size ? "?" + next : ""), { scroll: false });
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={UserSearch}
        title="Leads"
        description={manages ? "Follow every inquiry from first contact to sale" : "The people assigned to you"}
        count={{ label: "Total Leads", value: total?.pagination.totalItems }} loading={counting}
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchBox label="Search name, phone or email" value={filters.search ?? ""} onSearch={(search) => change({ search })} />
        <Choice
          label="Filter by source" value={filters.source ?? "all"} options={{ all: "All sources", ...sourceLabels }}
          onChange={(source) => change({ source })}
        />
        {manages && (
          <Choice
            label="Filter by assigned person" value={filters.assignedTo ?? "all"} onChange={(assignedTo) => change({ assignedTo })}
            options={{
              all: "Everyone", me: "My leads", none: "Unassigned",
              ...Object.fromEntries((staff ?? []).map((person) => [person._id, person.name])),
            }}
          />
        )}
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <div role="group" aria-label="View" className="flex gap-1 rounded-full bg-white p-1 border border-haven-navy/10">
            {([["list", List, "List"], ["board", Columns3, "Board"]] as const).map(([name, Icon, label]) => (
              <Button
                key={name} size="sm" className="rounded-full" aria-pressed={view === name}
                variant={view === name ? "default" : "ghost"} onClick={() => change({ view: name === "board" ? name : "" })}
              >
                <Icon /> {label}
              </Button>
            ))}
          </div>
          <Button className="rounded-xl px-6 py-3 h-auto" onClick={() => setAdding(true)}>
            <Plus className="w-5 h-5" /> Add Lead
          </Button>
        </div>
      </div>

      {view === "board" ? (
        <div className="grid snap-x grid-flow-col auto-cols-[minmax(17rem,1fr)] gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => (
            <BoardColumn key={stage} stage={stage} filters={filters} busy={busy} onMove={move} />
          ))}
        </div>
      ) : (
        <LeadTable
          filters={filters} busy={busy} onMove={move} stage={stages.find((stage) => stage === get("stage"))}
          page={Math.max(1, Number(get("page")) || 1)} onChange={change}
        />
      )}

      {dialog}
      <FormDialog title="Add New Lead" open={adding} onClose={() => setAdding(false)}>
        <LeadForm onDone={() => setAdding(false)} />
      </FormDialog>
    </div>
  );
}

function StageChoice({ lead, busy, onMove, className }: { lead: Lead; busy: boolean; onMove: Move; className?: string }) {
  if (lead.stage === "won") return <StageBadge stage="won" />;
  return (
    <Choice
      label={"Status of " + lead.name} value={lead.stage} disabled={busy} className={className}
      options={{ ...stageLabels, won: "Won (convert)" }} onChange={(stage) => onMove(lead, stage as Stage)}
    />
  );
}

function NextFollowUp({ lead }: { lead: Lead }) {
  if (!lead.nextFollowUp) return null;
  const due = new Date(lead.nextFollowUp);
  return <p className={"text-sm " + (due < new Date() ? "text-red-700" : "text-haven-navy")}>Follow up {format(due, "d MMM, h:mm a")}</p>;
}

function BoardColumn({ stage, filters, busy, onMove }: { stage: Stage; filters: LeadFilters; busy: boolean; onMove: Move }) {
  const [limit, setLimit] = useState(20);
  const [over, setOver] = useState(false);
  const { data, isFetching, isError, refetch } = useGetLeadsQuery({ ...filters, stage, page: 1, limit }, fresh);
  const total = data?.pagination.totalItems ?? 0;
  return (
    <section
      aria-label={stageLabels[stage]}
      className={"flex snap-start flex-col gap-3 rounded-2xl border p-3 transition-colors " +
        (over ? "border-haven-action bg-haven-deep/10" : "border-haven-navy/10 bg-haven-deep/5")}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("application/x-lead")) return;
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node | null) && setOver(false)}
      onDrop={(event) => {
        setOver(false);
        const dropped = event.dataTransfer.getData("application/x-lead");
        if (!dropped || busy) return;
        event.preventDefault();
        onMove(JSON.parse(dropped) as Lead, stage);
      }}
    >
      <h2 className="flex items-center justify-between px-1 text-base font-semibold text-haven-navy">
        {stageLabels[stage]} <span className="text-sm font-normal text-haven-muted">{data && total}</span>
      </h2>
      {data?.data.map((lead) => (
        <article
          key={lead._id}
          draggable={lead.stage !== "won"}
          onDragStart={(event) => event.dataTransfer.setData("application/x-lead", JSON.stringify(lead))}
          className="space-y-3 rounded-xl border border-haven-navy/10 bg-white p-4"
        >
          <div className="space-y-1">
            <LeadLink id={lead._id}>{lead.name}</LeadLink>
            <ContactLinks phone={lead.phone} email={lead.phone ? undefined : lead.email} />
          </div>
          {lead.property && <p className="truncate text-sm text-haven-navy">{lead.property.title}</p>}
          {lead.budget !== undefined && <p className="text-sm font-semibold text-haven-navy">${lead.budget.toLocaleString("en-US")}</p>}
          <NextFollowUp lead={lead} />
          {lead.lostReason && <p className="line-clamp-2 text-sm text-haven-muted">{lead.lostReason}</p>}
          <p className="text-xs text-haven-muted">
            {lead.assignedTo?.name ?? "Unassigned"} · {ago(lead.updatedAt)}
          </p>
          {lead.stage !== "won" && <StageChoice lead={lead} busy={busy} onMove={onMove} className="w-full" />}
        </article>
      ))}
      {!data && (isFetching ? <Loading><LeadCardsSkeleton /></Loading> : isError && (
        <p role="alert" className="px-1 py-6 text-center text-sm text-haven-muted">
          <button className="underline underline-offset-4" onClick={refetch}>Could not load. Try again</button>
        </p>
      ))}
      {data && !total && <p className="px-1 py-6 text-center text-sm text-haven-muted">No leads</p>}
      {total > limit && limit < 100 && (
        <Button variant="ghost" size="sm" disabled={isFetching} onClick={() => setLimit(limit + 20)}>Show more</Button>
      )}
      {total > 100 && limit >= 100 && <p className="px-1 text-center text-xs text-haven-muted">Use the list to see the rest</p>}
    </section>
  );
}

function LeadTable({ filters, stage, page, busy, onMove, onChange }: {
  filters: LeadFilters; stage?: Stage; page: number; busy: boolean; onMove: Move;
  onChange: (changes: Record<string, string>) => void;
}) {
  const { currentData, isFetching, refetch } = useGetLeadsQuery({ ...filters, stage, page, limit: 15 }, fresh);
  return (
    <div className="space-y-6">
      <Choice
        label="Filter by status" value={stage ?? "all"} options={{ all: "All statuses", ...stageLabels }}
        onChange={(value) => onChange({ stage: value })}
      />
      {!currentData ? (
        <PageState loading={isFetching} skeleton={<CardListSkeleton />} message="Leads could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>No leads match. New website inquiries appear here by themselves.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {currentData.data.map((lead) => (
            <li key={lead._id} className={panel + " flex flex-col gap-4 p-5 xl:flex-row xl:items-center"}>
              <div className="min-w-0 flex-1 space-y-1">
                <LeadLink id={lead._id}>{lead.name}</LeadLink>
                <ContactLinks phone={lead.phone} email={lead.email} />
              </div>
              <div className="min-w-0 text-sm text-haven-muted xl:w-64">
                <p className="truncate text-haven-navy">{lead.property?.title ?? sourceLabels[lead.source]}</p>
                <p>{lead.assignedTo?.name ?? "Unassigned"} · {ago(lead.updatedAt)}</p>
                <NextFollowUp lead={lead} />
              </div>
              <StageChoice lead={lead} busy={busy} onMove={onMove} />
            </li>
          ))}
        </ul>
      )}
      <PageControls
        page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={(next) => onChange({ page: String(next) })}
      />
    </div>
  );
}
