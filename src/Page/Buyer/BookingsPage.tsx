"use client";

import { Facts, ListingSummary, Person, Section, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { fresh } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import { BuyerListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { useLazyGetBookingQuery } from "@/src/redux/features/Admin/Bookings/bookings";
import type { Booking } from "@/src/types/inquiry.type";
import { apiError } from "@/src/utils/apiError";

import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useGetMyBookingRequestQuery,
  useCompleteBookingMutation,
} from "@/src/redux/features/Buyer/buyers";
import { CreditCard, Calendar, MapPin, Eye, CheckCircle, Clock, XCircle, AlertCircle, Building2, ArrowRight, DollarSign } from "lucide-react";

const day = (date: string) => format(new Date(date), "d MMM yyyy");

const getStatusConfig = (status: string) => {
  switch (status.toLowerCase()) {
    case "pending":
    case "scheduled":
      return {
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Clock,
        label: "Pending",
      };
    case "confirmed":
      return {
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: CheckCircle,
        label: "Confirmed",
      };
    case "completed":
      return {
        color: "bg-green-50 text-green-700 border-green-200",
        icon: CheckCircle,
        label: "Completed",
      };
    case "cancelled":
      return {
        color: "bg-red-50 text-red-700 border-red-200",
        icon: XCircle,
        label: "Cancelled",
      };
    default:
      return {
        color: "bg-gray-50 text-gray-700 border-gray-200",
        icon: AlertCircle,
        label: status,
      };
  }
};

function StatusTag({ status }: { status: string }) {
  const { color, icon: Icon, label } = getStatusConfig(status);
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${color}`}>
      <Icon className="w-4 h-4" />
      {label}
    </span>
  );
}

const BookingsPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching, refetch } = useGetMyBookingRequestQuery({ page, limit: 10 }, fresh);
  const [updateBooking, { isLoading: isUpdating }] =
    useCompleteBookingMutation();
  const router = useRouter();
  const drawer = useOpenRow<Booking>(data?.data);
  const booking = drawer.row;
  const [load] = useLazyGetBookingQuery();
  // The list may still show it as it was before the news.
  useLinkedItem(load, (row) => { drawer.open(row); void refetch(); });

  const complete = async (row: Booking) => {
    try {
      await updateBooking({ id: row._id }).unwrap();
      drawer.patch({ status: "completed" });
      toast.success("Booking completed");
    } catch (error) {
      toast.error(apiError(error, "Could not update this booking. Try again."));
    }
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <CreditCard className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">
              My Bookings
            </h1>
            <p className="text-white/95 mt-1">
              View and manage your property bookings
            </p>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        {!data ? (
          <PageState loading={isFetching} skeleton={<BuyerListSkeleton />} message="Your bookings could not be loaded." onRetry={refetch} />
        ) : data.data?.length > 0 ? (
          <div className="divide-y divide-haven-action/10">
            {data.data.map((row: Booking) => {
              return (
                <div
                  key={row._id}
                  onClick={() => drawer.open(row)}
                  className="cursor-pointer p-6 hover:bg-haven-mist/50 transition-colors group"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                    {/* Property Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-haven-deep/5 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-6 h-6 text-haven-navy" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg text-haven-navy truncate group-hover:text-haven-navy transition-colors">
                            {row.property?.title ?? "Listing removed"}
                          </h3>
                          <div className="flex items-center gap-1.5 text-sm text-haven-muted mt-1">
                            <MapPin className="w-4 h-4 shrink-0" />
                            <span className="truncate">
                              {row.property?.location ?? "Location unavailable"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex flex-wrap items-center gap-4 xl:gap-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm text-haven-muted">
                          {new Date(row.date ?? row.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-haven-muted" />
                        <span className="font-semibold text-haven-navy">
                          ${row.amount.toLocaleString()}
                        </span>
                      </div>

                      <StatusTag status={row.status} />

                      <button
                          aria-label={"View " + (row.property?.title ?? "details")}
                        className="flex items-center gap-2 px-4 py-2 bg-haven-deep/5 hover:bg-haven-action text-haven-navy hover:text-white rounded-xl transition-all duration-300 font-medium text-sm group/btn"
                      >
                        <Eye className="w-4 h-4" />
                        View
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-haven-deep/5 flex items-center justify-center mb-4">
              <CreditCard className="w-10 h-10 text-haven-navy/30" />
            </div>
            <h3 className="text-xl font-semibold text-haven-navy mb-2">
              No Bookings Yet
            </h3>
            <p className="text-haven-muted mb-6 max-w-md mx-auto">
              You haven&apos;t made any property bookings yet. Browse our
              properties and make your first booking.
            </p>
            <button
              onClick={() => router.push("/listings")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-haven-action hover:bg-haven-navy text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-haven-navy/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Building2 className="w-5 h-5" />
              Browse Properties
            </button>
          </div>
        )}
      </div>

      {data && <PageControls page={page} totalPages={data.pagination.totalPages} onChange={setPage} />}

      {booking && (
        <Drawer
          title="Booking Details" subtitle={<StatusTag status={booking.status} />} open={drawer.isOpen} onClose={drawer.close}
          footer={booking.status === "confirmed" && (
            <Button disabled={isUpdating} onClick={() => complete(booking)}>{isUpdating ? "Saving…" : "Mark as Completed"}</Button>
          )}
        >
          {booking.awaitingPayment && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Your advance has not been paid, so this property is not booked yet.
              {booking.property && (
                <> To finish, <Link href={"/listings/" + booking.property._id} className="font-semibold underline underline-offset-4">open the property</Link> and choose Book Property again.</>
              )}
            </p>
          )}
          <Section title="Property"><ListingSummary listing={booking.property} /></Section>
          <Facts
            items={[
              ["Advance", "$" + booking.amount.toLocaleString()],
              ["Payment", booking.paidAt ? "Paid" : booking.awaitingPayment ? "Not paid yet" : "No online payment"],
              ["Booked on", day(booking.date ?? booking.createdAt)],
              ["Paid on", booking.paidAt ? day(booking.paidAt) : "Not paid online"],
            ]}
          />
          <Person title="Your contact details" name={booking.name} email={booking.email} phone={booking.phone} />
          <Section title="Booking number"><p className="text-sm wrap-anywhere">{booking.id}</p></Section>
        </Drawer>
      )}
    </div>
  );
};

export default BookingsPage;
