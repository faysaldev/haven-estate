"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Loader2, MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/src/components/dashboard/ConfirmDialog";
import { InquiryStatus, ListingSummary, OpenRow, Person, Section, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { TableSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Table } from "@/src/components/finance/parts";
import { Choice, field, fresh, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  useDeleteRequestMutation, useGetAllRequestViewingQuery, useLazyGetRequestQuery, useReplyToRequestMutation, useUpdateRequestViewingMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { InfoRequest } from "@/src/types/inquiry.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";

const statuses = { all: "All statuses", unread: "New", read: "Read", responded: "Responded", archived: "Archived" };
const when = (date: string) => format(new Date(date), "d MMM yyyy, h:mm a");

const heads = ["From", "Property", "Message", "Received", "Status"];

export default function RequestsManagement() {
  const me = useAppSelector(selectCurrentUser);
  const manages = isManager(me?.role);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const { data, currentData, isFetching, refetch } = useGetAllRequestViewingQuery(
    { page, limit: 10, search: search || undefined, status: status === "all" ? undefined : status }, fresh);
  const [updateStatus, { isLoading: updating }] = useUpdateRequestViewingMutation();
  const [remove] = useDeleteRequestMutation();
  const drawer = useOpenRow(currentData?.data);
  const [deleting, setDeleting] = useState<InfoRequest>();
  const request = drawer.row;

  const open = (row: InfoRequest) => {
    drawer.open(row);
    // If someone else already moved it on, the server keeps their status.
    if (row.status === "unread")
      updateStatus({ id: row._id, body: { status: "read", from: "unread" } }).unwrap()
        .then(() => drawer.patch({ status: "read" })).catch(() => {});
  };
  const [load] = useLazyGetRequestQuery();
  useLinkedItem(load, open);
  const change = async (id: string, next: InfoRequest["status"]) => {
    try {
      await updateStatus({ id, body: { status: next } }).unwrap();
      drawer.patch({ status: next });
      toast.success("Request marked as " + statuses[next].toLowerCase());
    } catch (error) {
      toast.error(apiError(error, "Could not update this request. Try again."));
    }
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={MessageSquare} title="Information Requests" description="Read and answer questions about your properties"
        count={{ label: "Total Requests", value: data?.pagination.totalItems }} loading={isFetching}
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchBox label="Search name, phone or property" value="" onSearch={(text) => { setSearch(text); setPage(1); }} />
        <Choice label="Filter by status" value={status} options={statuses} onChange={(value) => { setStatus(value); setPage(1); }} />
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<TableSkeleton title="All requests" heads={heads} />} message="Requests could not be loaded." onRetry={refetch} />
      ) : (
        <>
          <Table title="All requests" heads={heads} empty="No requests match.">
            {currentData.data.map((row) => (
              <OpenRow key={row._id} name={row.name} note={row.email} onOpen={() => open(row)}>
                <td className="min-w-40 wrap-anywhere">{row.property_id?.title ?? "Property deleted"}</td>
                <td className="min-w-52"><p className="line-clamp-2 max-w-xs text-haven-muted wrap-anywhere">{row.message}</p></td>
                <td className="whitespace-nowrap">{format(new Date(row.createdAt), "d MMM yyyy")}</td>
                <td><InquiryStatus status={row.status} /></td>
              </OpenRow>
            ))}
          </Table>
          <PageControls page={page} totalPages={currentData.pagination.totalPages} onChange={setPage} />
        </>
      )}

      {request && (
        <Drawer
          title={request.name} open={drawer.isOpen} onClose={drawer.close}
          subtitle={<span className="flex flex-wrap items-center gap-2"><InquiryStatus status={request.status} /> {when(request.createdAt)}</span>}
          footer={
            <>
              {manages && (
                <Button variant="ghost" className="mr-auto text-red-700 hover:bg-red-50 hover:text-red-700" onClick={() => setDeleting(request)}>Delete</Button>
              )}
              {request.status === "archived" ? (
                <Button variant="outline" disabled={updating} onClick={() => change(request._id, request.replies?.length ? "responded" : "read")}>Restore</Button>
              ) : (
                <>
                  <Button variant="outline" disabled={updating} onClick={() => change(request._id, "archived")}>Archive</Button>
                  {request.status !== "responded" && (
                    <Button variant="outline" disabled={updating} onClick={() => change(request._id, "responded")}>Mark as Responded</Button>
                  )}
                </>
              )}
            </>
          }
        >
          <Person name={request.name} email={request.email} phone={request.phone} />
          <Section title="Property"><ListingSummary listing={request.property_id} /></Section>
          <Section title="Message">
            <p className="rounded-xl bg-haven-mist p-4 text-sm leading-relaxed whitespace-pre-line wrap-anywhere">{request.message}</p>
          </Section>
          {!!request.replies?.length && (
            <Section title="Replies">
              <ul className="space-y-3">
                {request.replies.map((reply) => (
                  <li key={reply.sentAt} className="ml-6 rounded-xl bg-haven-action/10 p-4 text-sm">
                    <p className="leading-relaxed whitespace-pre-line wrap-anywhere">{reply.text}</p>
                    <p className="mt-2 text-xs text-haven-muted">{reply.by?.name ?? "Former staff"}, {when(reply.sentAt)}</p>
                  </li>
                ))}
              </ul>
            </Section>
          )}
          <ReplyForm key={request._id} request={request} onSent={(text) => drawer.patch({
            status: "responded", replies: [...(request.replies ?? []), { text, sentAt: new Date().toISOString(), by: me }],
          })} />
        </Drawer>
      )}
      <ConfirmDialog
        onClose={() => setDeleting(undefined)}
        ask={deleting && {
          title: "Delete this request?", text: "This cannot be undone. To keep a record, archive it instead.",
          button: "Delete", done: "Request deleted",
          about: { name: deleting.name, note: deleting.property_id?.title },
          run: async () => {
            await remove(deleting._id).unwrap();
            drawer.close();
            if (page > 1 && currentData?.data.length === 1) setPage(page - 1);
          },
        }}
      />
    </div>
  );
}

function ReplyForm({ request, onSent }: { request: InfoRequest; onSent: (text: string) => void }) {
  const [message, setMessage] = useState("");
  const [reply, { isLoading }] = useReplyToRequestMutation();
  return (
    <form
      className="space-y-3"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!message.trim()) return;
        try {
          await reply({ id: request._id, message: message.trim() }).unwrap();
          setMessage("");
          onSent(message.trim());
          toast.success("Reply sent to " + request.email);
        } catch (error) {
          toast.error(apiError(error, "Could not send your reply. Try again."));
        }
      }}
    >
      <Label htmlFor="reply" className="text-haven-muted">{request.replies?.length ? "Write another reply" : "Write a reply"}</Label>
      <Textarea
        id="reply" required maxLength={5000} value={message} disabled={isLoading} className={field + " min-h-32"}
        onChange={(event) => setMessage(event.target.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-haven-muted wrap-anywhere">Sent by email to {request.email}</p>
        <Button type="submit" disabled={isLoading || !message.trim()}>
          {isLoading ? <Loader2 className="animate-spin" /> : <Send />} {isLoading ? "Sending…" : "Send Reply"}
        </Button>
      </div>
    </form>
  );
}
