"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  ArrowLeft, ArrowRightLeft, Calendar, CalendarPlus, CheckCheck, Mail, MessageSquare, Pencil, Phone,
  StickyNote, Trash2, UserCheck, Users,
} from "lucide-react";
import { toast } from "sonner";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { LeadSkeleton } from "@/src/components/dashboard/skeletons";
import { Choice, ContactLinks, field, FormDialog, fresh, panel, StageBadge } from "@/src/components/leads/fields";
import { FollowUpActions, FollowUpForm } from "@/src/components/leads/FollowUpForms";
import { LeadForm } from "@/src/components/leads/LeadForm";
import { useLeadStage } from "@/src/components/leads/useLeadStage";
import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import {
  useAssignLeadMutation, useDeleteLeadMutation, useGetLeadQuery, useGetLeadStaffQuery, useLogActivityMutation,
} from "@/src/redux/features/Admin/Leads/leadsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import {
  followUpLabels, sourceLabels, stagesWithout, type LeadActivity, type LeadFull, type Stage,
} from "@/src/types/lead.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";

const when = (date: string) => format(new Date(date), "d MMM yyyy, h:mm a");
const icons: Record<LeadActivity["type"], typeof Mail> = {
  note: StickyNote, call: Phone, email: Mail, meeting: Users, inquiry: MessageSquare,
  viewing: Calendar, stage: ArrowRightLeft, assigned: UserCheck, follow_up: CheckCheck,
};
const heading = "text-xl font-sans font-semibold text-haven-navy";

export default function LeadDetails({ id }: { id: string }) {
  const { data: lead, isFetching, error, refetch } = useGetLeadQuery(id, fresh);
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const [open, setOpen] = useState<"edit" | "follow-up">();
  const { move, dialog, busy } = useLeadStage();
  const router = useRouter();
  const [remove, { isLoading: isRemoving }] = useDeleteLeadMutation();
  const close = () => setOpen(undefined);

  const back = (
    <Link href="/admin/leads" className="inline-flex items-center gap-2 text-sm text-haven-muted hover:text-haven-navy">
      <ArrowLeft className="size-4" /> All leads
    </Link>
  );
  // Reassigning can take a lead away, so an error hides what was loaded before.
  if (!lead || (error && "status" in error && error.status === 404)) return (
    <div className="space-y-6">
      {back}
      <PageState loading={isFetching} skeleton={<LeadSkeleton />} message="This lead was not found, or it is assigned to someone else." onRetry={refetch} />
    </div>
  );

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      {back}
      <header className={panel + " flex flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center"}>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-sans font-bold text-haven-navy wrap-anywhere">{lead.name}</h1>
            <StageBadge stage={lead.stage} />
          </div>
          <ContactLinks phone={lead.phone} email={lead.email} />
          {lead.lostReason && <p className="text-sm text-haven-muted">Lost: {lead.lostReason}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {lead.stage !== "won" && (
            <>
              <Choice
                label="Status" value={lead.stage} disabled={busy} onChange={(stage) => move(lead, stage as Stage)}
                options={{ ...stagesWithout("won") }}
              />
              <Button disabled={busy} onClick={() => move(lead, "won")}><UserCheck /> Convert to Customer</Button>
            </>
          )}
          <Button variant="outline" size="icon" aria-label="Edit lead" onClick={() => setOpen("edit")}><Pencil /></Button>
          {manages && lead.stage !== "won" && (
            <Button
              variant="outline" size="icon" aria-label="Delete lead" disabled={isRemoving}
              onClick={async () => {
                if (!confirm(`Delete ${lead.name}, including the timeline and follow-ups? This cannot be undone.`)) return;
                try {
                  await remove(id).unwrap();
                  toast.success("Lead deleted");
                  router.replace("/admin/leads");
                } catch (failure) {
                  toast.error(apiError(failure, "Could not delete this lead. Try again."));
                }
              }}
            >
              <Trash2 />
            </Button>
          )}
        </div>
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <Timeline lead={lead} />
        <div className="space-y-6 max-xl:order-first">
          <section className={panel + " space-y-4 p-5"}>
            <div className="flex items-center justify-between gap-3">
              <h2 className={heading}>Follow-ups</h2>
              {lead.stage !== "lost" && (
                <Button size="sm" variant="outline" onClick={() => setOpen("follow-up")}><CalendarPlus /> Plan</Button>
              )}
            </div>
            {!lead.followUps.length && <p className="text-sm text-haven-muted">Nothing planned.</p>}
            {lead.followUps.map((item) => (
              <div key={item._id} className="space-y-3 rounded-xl bg-haven-mist p-4">
                <div>
                  <p className="font-medium text-haven-navy">{followUpLabels[item.type]}</p>
                  <p className={"text-sm " + (new Date(item.dueAt) < new Date() ? "text-red-700" : "text-haven-muted")}>{when(item.dueAt)}</p>
                  {item.note && <p className="mt-1 text-sm text-haven-navy wrap-anywhere">{item.note}</p>}
                </div>
                <FollowUpActions lead={lead} followUp={item} />
              </div>
            ))}
          </section>
          <section className={panel + " space-y-4 p-5"}>
            <h2 className={heading}>Details</h2>
            {manages ? <Assign lead={lead} /> : null}
            <dl className="space-y-3 text-sm">
              {([
                ["Source", sourceLabels[lead.source]],
                ["Budget", lead.budget === undefined ? "Not given" : "$" + lead.budget.toLocaleString("en-US")],
                ["Property", lead.property
                  ? <Link className="underline underline-offset-4" href={"/listings/" + lead.property._id}>{lead.property.title}</Link>
                  : "None"],
                ["Added", when(lead.createdAt)],
              ] as const).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-haven-muted">{label}</dt>
                  <dd className="text-right text-haven-navy wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {dialog}
      <FormDialog title={open === "edit" ? "Edit Lead" : "Plan Follow-up"} open={!!open} onClose={close}>
        {open === "edit" ? <LeadForm lead={lead} onDone={close} /> : <FollowUpForm lead={id} onDone={close} />}
      </FormDialog>
    </div>
  );
}

function Assign({ lead }: { lead: LeadFull }) {
  const { data: staff } = useGetLeadStaffQuery();
  const [assign, { isLoading }] = useAssignLeadMutation();
  const person = lead.assignedTo;
  return (
    <div className="space-y-2">
      <p className="text-sm text-haven-muted">Assigned to</p>
      <Choice
        label="Assigned to" className="w-full" disabled={isLoading} value={person?._id ?? "none"}
        options={{
          none: "Unassigned", auto: "Next agent in turn",
          // Someone who left stays visible until the lead is moved.
          ...(person && { [person._id]: person.name + (person.isSuspended ? " (deactivated)" : "") }),
          ...Object.fromEntries((staff ?? []).map(({ _id, name }) => [_id, name])),
        }}
        onChange={async (value) => {
          try {
            const updated = await assign({ id: lead._id, assignedTo: value === "none" ? null : value }).unwrap();
            toast.success(updated.assignedTo ? "Assigned to " + updated.assignedTo.name : "Lead unassigned");
          } catch (error) {
            toast.error(apiError(error, "Could not assign this lead. Try again."));
          }
        }}
      />
    </div>
  );
}

function Timeline({ lead }: { lead: LeadFull }) {
  const [log, { isLoading }] = useLogActivityMutation();
  const [type, setType] = useState("note");
  return (
    <section className={panel + " space-y-6 p-5 sm:p-6"}>
      <h2 className={heading}>Timeline</h2>
      <form
        className="space-y-3"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const text = String(new FormData(form).get("text")).trim();
          try {
            await log({ id: lead._id, type, text }).unwrap();
            form.reset();
          } catch (error) {
            toast.error(apiError(error, "Could not save this entry. Try again."));
          }
        }}
      >
        <Textarea name="text" aria-label="New entry" required maxLength={5000} placeholder="Write a note, or what you discussed" className={field} />
        <div className="flex flex-wrap justify-between gap-3">
          <Choice label="Entry type" value={type} onChange={setType} options={{ note: "Note", call: "Call", email: "Email", meeting: "Meeting" }} />
          <Button type="submit" disabled={isLoading}>{isLoading ? "Saving…" : "Add to Timeline"}</Button>
        </div>
      </form>
      <ol className="space-y-5">
        {lead.activities.map((item) => {
          const Icon = icons[item.type];
          return (
            <li key={item._id} className="flex gap-4">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-haven-mist text-haven-navy">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="whitespace-pre-line text-haven-navy wrap-anywhere">{item.text}</p>
                <p className="mt-0.5 text-sm text-haven-muted">{item.by?.name ?? (["inquiry", "viewing"].includes(item.type) ? "Website" : "Automatic")} · {when(item.createdAt)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
