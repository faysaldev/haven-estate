"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ListTodo } from "lucide-react";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { CardListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Choice, ContactLinks, fresh, LeadLink, panel, StageBadge } from "@/src/components/leads/fields";
import { FollowUpActions } from "@/src/components/leads/FollowUpForms";
import { Button } from "@/src/components/ui/button";
import { useGetFollowUpsQuery } from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { followUpLabels, type FollowUpView } from "@/src/types/lead.type";
import { isManager } from "@/src/utils/roles";

const views: Record<FollowUpView, { label: string; empty: string }> = {
  overdue: { label: "Overdue", empty: "Nothing is overdue." },
  today: { label: "Today", empty: "Nothing is due today." },
  upcoming: { label: "Upcoming", empty: "Nothing is planned. Move a lead to Follow-up to plan one." },
  done: { label: "Done", empty: "Nothing is done yet." },
};

export default function FollowUpsManagement() {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const [view, setView] = useState<FollowUpView>("today");
  const [owner, setOwner] = useState("all");
  const [page, setPage] = useState(1);
  const { data, currentData, isFetching, refetch } = useGetFollowUpsQuery(
    { view, page, limit: 15, ...(owner === "me" && { assignedTo: "me" }) }, fresh);
  const counts = data?.counts;

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={ListTodo}
        title="Follow-ups"
        description="Who to contact, and when"
        count={{ label: "Due Now", value: counts && counts.overdue + counts.today }} loading={isFetching}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Show" className="grid grid-cols-2 gap-1 rounded-2xl bg-white p-1 border border-haven-navy/10 max-sm:w-full sm:flex">
          {(Object.keys(views) as FollowUpView[]).map((name) => (
            <Button
              key={name} size="sm" className="rounded-full" variant={view === name ? "default" : "ghost"} aria-pressed={view === name}
              onClick={() => {
                setView(name);
                setPage(1);
              }}
            >
              {views[name].label} {counts && `(${counts[name]})`}
            </Button>
          ))}
        </div>
        {manages && (
          <Choice
            label="Whose follow-ups" value={owner} options={{ all: "Everyone", me: "My follow-ups" }}
            onChange={(value) => {
              setOwner(value);
              setPage(1);
            }}
          />
        )}
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<CardListSkeleton />} message="Follow-ups could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>{views[view].empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {currentData.data.map((item) => (
            <li key={item._id} className={panel + " flex flex-col gap-4 p-5 xl:flex-row xl:items-center"}>
              <div className="xl:w-44">
                <p className="font-medium text-haven-navy">{followUpLabels[item.type]}</p>
                <p className={"text-sm " + (view === "overdue" ? "text-red-700" : "text-haven-muted")}>
                  {format(new Date(item.doneAt ?? item.dueAt), "d MMM yyyy, h:mm a")}
                </p>
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                {item.lead && (
                  <div className="flex flex-wrap items-center gap-2">
                    <LeadLink id={item.lead._id}>{item.lead.name}</LeadLink> <StageBadge stage={item.lead.stage} />
                  </div>
                )}
                <ContactLinks phone={item.lead?.phone} email={item.lead?.email} />
                {(item.result || item.note) && <p className="text-sm text-haven-navy wrap-anywhere">{item.result || item.note}</p>}
              </div>
              {manages && <p className="text-sm text-haven-muted">{item.lead?.assignedTo?.name ?? "Unassigned"}</p>}
              {!item.doneAt && item.lead && <FollowUpActions lead={item.lead} followUp={item} />}
            </li>
          ))}
        </ul>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
    </div>
  );
}
