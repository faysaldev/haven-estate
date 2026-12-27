"use client";

import { useState } from "react";
import { addDays, addMonths, format } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight, List, Plus } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/src/components/dashboard/ConfirmDialog";
import { InquiryStatus, ListingSummary, OpenRow, Person, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { CalendarSkeleton, TableSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Table } from "@/src/components/finance/parts";
import { Choice, FormDialog, fresh, panel, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import { ViewingForm } from "@/src/components/viewings/ViewingForm";
import { calendarDays, dayKey, showTime, ViewingsCalendar, type Span } from "@/src/components/viewings/ViewingsCalendar";
import {
  useDeleteScheduleViewingMutation, useGetAllScheduleViewingQuery, useLazyGetViewingQuery, useUpdateScheduleViewingMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { Viewing } from "@/src/types/inquiry.type";
import { apiError } from "@/src/utils/apiError";
import { showDay, todayKey } from "@/src/utils/finance";
import { isManager } from "@/src/utils/roles";

const statuses = { all: "All statuses", Scheduled: "Scheduled", Completed: "Completed", Cancelled: "Cancelled" };
const startOfToday = () => new Date(todayKey() + "T00:00");
const LIMIT = 500;

const heads = ["Customer", "Property", "Date", "Time", "Status"];

export default function ViewingsManagement() {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const [view, setView] = useState<"calendar" | "table">("calendar");
  const [span, setSpan] = useState<Span>("month");
  const [anchor, setAnchor] = useState(startOfToday);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [day, setDay] = useState({ open: false, key: todayKey() });
  const [adding, setAdding] = useState<string>();
  const [deleting, setDeleting] = useState<Viewing>();
  const [updateStatus, { isLoading: updating }] = useUpdateScheduleViewingMutation();
  const [remove] = useDeleteScheduleViewingMutation();

  const calendar = view === "calendar";
  const days = calendarDays(anchor, span);
  const { currentData, isFetching, refetch } = useGetAllScheduleViewingQuery({
    status: status === "all" ? undefined : status,
    ...(calendar ? { page: 1, limit: LIMIT, from: dayKey(days[0]), to: dayKey(days[days.length - 1]) }
      : { page, limit: 10, search: search || undefined }),
  }, fresh);
  const viewings = currentData?.data;
  const chosen = useOpenRow(viewings);
  const [load] = useLazyGetViewingQuery();
  useLinkedItem(load, chosen.open);
  const ofDay = viewings?.filter(({ view_date }) => view_date.slice(0, 10) === day.key) ?? [];

  const change = async (viewing: Viewing, next: Viewing["status"]) => {
    try {
      await updateStatus({ id: viewing._id, status: next }).unwrap();
      chosen.patch({ status: next });
      toast.success("Viewing marked as " + next.toLowerCase());
    } catch (error) {
      toast.error(apiError(error, "Could not update this viewing. Try again."));
    }
  };
  const move = (by: number) => setAnchor(span === "month" ? addMonths(new Date(anchor.getFullYear(), anchor.getMonth(), 1), by) : addDays(anchor, by * 7));
  const title = span === "month" ? format(anchor, "MMMM yyyy") : `${format(days[0], "d MMM")} to ${format(days[6], "d MMM yyyy")}`;

  const details = (viewing: Viewing) => (
    <article key={viewing._id} className={panel + " space-y-4 p-4"}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{showTime(viewing.view_time)}</h3>
        <InquiryStatus status={viewing.status} />
      </div>
      <Person name={viewing.name} email={viewing.email} phone={viewing.phone} />
      <ListingSummary listing={viewing.property_id} />
      <div className="flex flex-wrap gap-2">
        {viewing.status === "Scheduled" ? (
          <>
            <Button size="sm" disabled={updating} onClick={() => change(viewing, "Completed")}>Mark Completed</Button>
            <Button size="sm" variant="outline" disabled={updating} onClick={() => change(viewing, "Cancelled")}>Cancel Viewing</Button>
          </>
        ) : (
          <Button size="sm" variant="outline" disabled={updating} onClick={() => change(viewing, "Scheduled")}>Schedule Again</Button>
        )}
        {manages && (
          <Button size="sm" variant="ghost" className="ml-auto text-red-700 hover:bg-red-50 hover:text-red-700" onClick={() => setDeleting(viewing)}>Delete</Button>
        )}
      </div>
    </article>
  );

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner icon={CalendarDays} title="Viewings Management" description="Manage property viewing appointments" />

      <div className="flex flex-wrap items-center gap-3">
        <Toggle
          label="View" value={view} onChange={(next) => { setView(next); chosen.close(); }}
          options={[["table", "Table", List], ["calendar", "Calendar", CalendarDays]]}
        />
        {!calendar && <SearchBox label="Search name, phone or property" value={search} onSearch={(text) => { setSearch(text); setPage(1); }} />}
        {!calendar && <Choice label="Filter by status" value={status} options={statuses} onChange={(value) => { setStatus(value); setPage(1); }} />}
        <Button className="ml-auto h-auto rounded-xl px-6 py-3" onClick={() => setAdding(todayKey())}><Plus className="w-5 h-5" /> Add Viewing</Button>
      </div>

      {calendar && (
        <div className={panel + " flex flex-wrap items-center gap-3 p-3"}>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" aria-label={"Previous " + span} onClick={() => move(-1)}><ChevronLeft /></Button>
            <Button variant="outline" onClick={() => setAnchor(startOfToday())}>Today</Button>
            <Button variant="outline" size="icon" aria-label={"Next " + span} onClick={() => move(1)}><ChevronRight /></Button>
          </div>
          <h2 aria-live="polite" className="text-lg font-semibold text-haven-navy">{title}</h2>
          <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
            <Choice label="Filter by status" value={status} options={statuses} onChange={(value) => { setStatus(value); setPage(1); }} />
            <Toggle label="Calendar size" value={span} onChange={setSpan} options={[["month", "Month"], ["week", "Week"]]} />
          </div>
        </div>
      )}

      {!viewings ? (
        <PageState loading={isFetching} skeleton={calendar ? <CalendarSkeleton days={days.length} week={span === "week"} /> : <TableSkeleton title="All viewings" heads={heads} />} message="Viewings could not be loaded." onRetry={refetch} />
      ) : calendar ? (
        <>
          <ViewingsCalendar anchor={anchor} span={span} viewings={viewings} onOpen={(key) => setDay({ open: true, key })} onAdd={setAdding} />
          {currentData.pagination.totalItems > LIMIT && (
            <p className="text-sm text-haven-muted">Only the first {LIMIT} viewings are shown. Choose Week to see them all.</p>
          )}
        </>
      ) : (
        <>
          <Table title="All viewings" heads={heads} empty="No viewings match.">
            {viewings.map((viewing) => (
              <OpenRow key={viewing._id} name={viewing.name} note={viewing.phone} onOpen={() => chosen.open(viewing)}>
                <td className="min-w-40 wrap-anywhere">{viewing.property_id?.title ?? "Property deleted"}</td>
                <td className="whitespace-nowrap">{showDay(viewing.view_date.slice(0, 10))}</td>
                <td className="whitespace-nowrap">{showTime(viewing.view_time)}</td>
                <td><InquiryStatus status={viewing.status} /></td>
              </OpenRow>
            ))}
          </Table>
          <PageControls page={page} totalPages={currentData.pagination.totalPages} onChange={setPage} />
        </>
      )}

      <Drawer
        open={day.open} onClose={() => setDay({ ...day, open: false })} title={format(new Date(day.key + "T00:00"), "EEEE, d MMMM yyyy")}
        subtitle={`${ofDay.length || "No"} viewing${ofDay.length === 1 ? "" : "s"}${status === "all" ? "" : ", " + status.toLowerCase() + " only"}`}
        footer={<Button onClick={() => setAdding(day.key)}><Plus /> Add Viewing</Button>}
      >
        {ofDay.length ? ofDay.map(details) : (
          <p className="py-16 text-center text-haven-muted">Nothing is planned for this day.</p>
        )}
      </Drawer>
      {chosen.row && (
        <Drawer open={chosen.isOpen} onClose={chosen.close} title="Viewing details" subtitle={showDay(chosen.row.view_date.slice(0, 10))}>
          {details(chosen.row)}
        </Drawer>
      )}
      <FormDialog title="Add Viewing" open={!!adding} onClose={() => setAdding(undefined)}>
        {adding && <ViewingForm day={adding} onDone={() => setAdding(undefined)} />}
      </FormDialog>
      <ConfirmDialog
        onClose={() => setDeleting(undefined)}
        ask={deleting && {
          title: "Delete this viewing?", text: "This cannot be undone. To keep a record, cancel the viewing instead.",
          button: "Delete", done: "Viewing deleted",
          about: { name: deleting.name, note: `${showDay(deleting.view_date.slice(0, 10))}, ${showTime(deleting.view_time)}` },
          run: async () => {
            await remove(deleting._id).unwrap();
            chosen.close();
            if (!calendar && page > 1 && viewings?.length === 1) setPage(page - 1);
          },
        }}
      />
    </div>
  );
}

function Toggle<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; onChange: (value: T) => void;
  options: [value: T, label: string, icon?: React.ComponentType][];
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-full border border-haven-navy/10 bg-white p-1">
      {options.map(([key, text, Icon]) => (
        <Button key={key} size="sm" className="rounded-full" aria-pressed={value === key} variant={value === key ? "default" : "ghost"} onClick={() => onChange(key)}>
          {Icon && <Icon />} {text}
        </Button>
      ))}
    </div>
  );
}
