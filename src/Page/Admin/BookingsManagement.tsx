"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog, type Confirmation } from "@/src/components/dashboard/ConfirmDialog";
import { Facts, InquiryStatus, ListingSummary, OpenRow, Person, Section, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { TableSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Table } from "@/src/components/finance/parts";
import { Choice, fresh, SearchBox } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import {
  useDeleteBookingMutation, useGetAllBookingRequestQuery, useLazyGetBookingQuery, useUpdateBookingRequestMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import type { Booking } from "@/src/types/inquiry.type";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";

const statuses = { all: "All statuses", pending: "Pending", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
const day = (date: string) => format(new Date(date), "d MMM yyyy");
const dollars = (amount: number) => "$" + amount.toLocaleString();
const payment = ({ paidAt, awaitingPayment }: Booking) => (paidAt ? "Paid" : awaitingPayment ? "Awaiting payment" : "No online payment");

const heads = ["Customer", "Property", "Advance", "Payment", "Booked", "Status"];

export default function BookingsManagement() {
  const manages = isManager(useAppSelector(selectCurrentUser)?.role);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const { data, currentData, isFetching, refetch } = useGetAllBookingRequestQuery(
    { page, limit: 10, search: search || undefined, status: status === "all" ? undefined : status }, fresh);
  const [updateStatus, { isLoading: updating }] = useUpdateBookingRequestMutation();
  const [remove] = useDeleteBookingMutation();
  const drawer = useOpenRow(currentData?.data);
  const [load] = useLazyGetBookingQuery();
  useLinkedItem(load, drawer.open);
  const [ask, setAsk] = useState<Confirmation>();
  const booking = drawer.row;

  const change = async ({ _id }: Booking, next: Booking["status"]) => {
    await updateStatus({ id: _id, status: next }).unwrap();
    drawer.patch({ status: next, ...(next === "cancelled" && { awaitingPayment: false }) });
  };
  const advance = async (row: Booking) => {
    const next = row.status === "confirmed" ? "completed" : "confirmed";
    try {
      await change(row, next);
      toast.success("Booking " + next);
    } catch (error) {
      toast.error(apiError(error, "Could not update this booking. Check its payment status and try again."));
    }
  };
  const about = (row: Booking) => ({ name: row.property?.title ?? "Property deleted", note: `${row.name}, ${dollars(row.amount)}` });
  const askCancel = (row: Booking) => setAsk({
    title: "Cancel this booking?", button: "Cancel Booking", done: "Booking cancelled", about: about(row), run: () => change(row, "cancelled"),
    text: "The property becomes available again. " + (row.paidAt ? "The payment is not returned automatically. Refund it in Stripe." : "This cannot be undone."),
  });
  const askDelete = (row: Booking) => setAsk({
    title: "Delete this booking?", button: "Delete", done: "Booking deleted", about: about(row),
    text: "The booking and its record are removed for good. A property it was holding becomes available again." + (row.paidAt ? " The payment is not returned automatically." : ""),
    run: async () => {
      await remove(row._id).unwrap();
      drawer.close();
      if (page > 1 && currentData?.data.length === 1) setPage(page - 1);
    },
  });

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={CreditCard} title="Bookings Management" description="Manage property bookings and reservations"
        count={{ label: "Total Bookings", value: data?.pagination.totalItems }} loading={isFetching}
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchBox label="Search name, phone or property" value="" onSearch={(text) => { setSearch(text); setPage(1); }} />
        <Choice label="Filter by status" value={status} options={statuses} onChange={(value) => { setStatus(value); setPage(1); }} />
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<TableSkeleton title="All bookings" heads={heads} />} message="Bookings could not be loaded." onRetry={refetch} />
      ) : (
        <>
          <Table title="All bookings" heads={heads} empty="No bookings match.">
            {currentData.data.map((row) => (
              <OpenRow key={row._id} name={row.name} note={row.email} onOpen={() => drawer.open(row)}>
                <td className="min-w-40 wrap-anywhere">{row.property?.title ?? "Property deleted"}</td>
                <td className="whitespace-nowrap tabular-nums">{dollars(row.amount)}</td>
                <td className="whitespace-nowrap">{payment(row)}</td>
                <td className="whitespace-nowrap">{day(row.createdAt)}</td>
                <td><InquiryStatus status={row.status} /></td>
              </OpenRow>
            ))}
          </Table>
          <PageControls page={page} totalPages={currentData.pagination.totalPages} onChange={setPage} />
        </>
      )}

      {booking && (
        <Drawer
          title={booking.property?.title ?? "Booking"} open={drawer.isOpen} onClose={drawer.close}
          subtitle={<InquiryStatus status={booking.status} />}
          footer={manages && (
            <>
              <Button variant="ghost" className="mr-auto text-red-700 hover:bg-red-50 hover:text-red-700" onClick={() => askDelete(booking)}>Delete</Button>
              {["pending", "confirmed"].includes(booking.status) && (
                <>
                  <Button variant="outline" disabled={updating} onClick={() => askCancel(booking)}>Cancel Booking</Button>
                  {!booking.awaitingPayment && (
                    <Button disabled={updating} onClick={() => advance(booking)}>
                      {booking.status === "confirmed" ? "Mark Completed" : "Confirm Booking"}
                    </Button>
                  )}
                </>
              )}
            </>
          )}
        >
          {booking.awaitingPayment && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              The customer has not paid yet. The booking is confirmed automatically when they do.
            </p>
          )}
          <Facts
            items={[
              ["Advance", dollars(booking.amount)],
              ["Payment", payment(booking)],
              ["Booked on", day(booking.createdAt)],
              ["Paid on", booking.paidAt ? day(booking.paidAt) : "Not paid online"],
            ]}
          />
          <Person name={booking.name} email={booking.email} phone={booking.phone} />
          <Section title="Property"><ListingSummary listing={booking.property} /></Section>
          <Section title="Booking number"><p className="text-sm wrap-anywhere">{booking.id}</p></Section>
        </Drawer>
      )}
      <ConfirmDialog ask={ask} onClose={() => setAsk(undefined)} />
    </div>
  );
}
