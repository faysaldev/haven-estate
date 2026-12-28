"use client";

import { Facts, ListingSummary, Person, Section, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { ConfirmDialog, type Confirmation } from "@/src/components/dashboard/ConfirmDialog";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { fresh } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { Drawer } from "@/src/components/ui/drawer";
import { BuyerListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { useLazyGetViewingQuery } from "@/src/redux/features/Admin/Bookings/bookings";
import type { Viewing } from "@/src/types/inquiry.type";

import {
  useGetMyScheduleViewingQuery,
  useCancelScheduleViewingMutation,
} from "@/src/redux/features/Buyer/buyers";
import { useState } from "react";
import { format } from "date-fns";
import { Calendar, Building2, MapPin, Eye, Clock, CheckCircle, XCircle } from "lucide-react";

// Viewing days are stored at midnight UTC.
const day = (date: string) => new Date(date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const getStatusConfig = (status: string) => {
  switch (status) {
    case "Scheduled":
      return {
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: Clock,
        label: "Scheduled",
      };
    case "Completed":
      return {
        color: "bg-green-50 text-green-700 border-green-200",
        icon: CheckCircle,
        label: "Completed",
      };
    case "Cancelled":
      return {
        color: "bg-red-50 text-red-700 border-red-200",
        icon: XCircle,
        label: "Cancelled",
      };
    default:
      return {
        color: "bg-gray-50 text-gray-700 border-gray-200",
        icon: Clock,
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

const ScheduleViewingPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching, refetch } = useGetMyScheduleViewingQuery({ page, limit: 10 }, fresh);
  const [cancelScheduleViewing] = useCancelScheduleViewingMutation();
  const drawer = useOpenRow<Viewing>(data?.data);
  const viewing = drawer.row;
  const [load] = useLazyGetViewingQuery();
  // The list may still show it as it was before the news.
  useLinkedItem(load, (row) => { drawer.open(row); void refetch(); });
  const [ask, setAsk] = useState<Confirmation>();
  const askCancel = (row: Viewing) => setAsk({
    title: "Cancel this viewing?", text: "This cannot be undone. You can schedule a new one if you change your mind.",
    button: "Cancel Viewing", done: "Viewing cancelled",
    about: { name: row.property_id?.title ?? "Property deleted", note: `${day(row.view_date)} at ${row.view_time}` },
    run: async () => {
      await cancelScheduleViewing(row._id).unwrap();
      drawer.patch({ status: "Cancelled" });
    },
  });

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">Scheduled Viewings</h1>
            <p className="text-white/95 mt-1">Manage your property viewing appointments</p>
          </div>
        </div>
      </div>

      {/* Viewings List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        {!data ? (
          <PageState loading={isFetching} skeleton={<BuyerListSkeleton />} message="Your viewings could not be loaded." onRetry={refetch} />
        ) : data.data?.length > 0 ? (
          <div className="divide-y divide-haven-action/10">
            {data.data.map((row: Viewing) => {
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
                            {row.property_id?.title || "N/A"}
                          </h3>
                          {row.property_id?.location && (
                            <div className="flex items-center gap-1.5 text-sm text-haven-muted mt-1">
                              <MapPin className="w-4 h-4 shrink-0" />
                              <span className="truncate">{row.property_id.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Viewing Details */}
                    <div className="flex flex-wrap items-center gap-4 xl:gap-6">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-haven-deep/5 rounded-lg">
                        <Calendar className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm font-medium text-haven-navy">
                          {new Date(row.view_date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span className="text-haven-navy/40">|</span>
                        <Clock className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm font-medium text-haven-navy">
                          {row.view_time}
                        </span>
                      </div>

                      <StatusTag status={row.status} />

                      <div className="flex items-center gap-2">
                        <button
                          aria-label={"View " + (row.property_id?.title ?? "details")}
                          className="flex items-center gap-2 px-4 py-2 bg-haven-deep/5 hover:bg-haven-action text-haven-navy hover:text-white rounded-xl transition-all duration-300 font-medium text-sm group/btn"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>

                        {row.status !== "Cancelled" && row.status !== "Completed" && (
                          <button
                            onClick={(event) => { event.stopPropagation(); askCancel(row); }}
                            className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-500 text-red-600 hover:text-white rounded-xl transition-all duration-300 font-medium text-sm"
                          >
                            <XCircle className="w-4 h-4" />
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-haven-deep/5 flex items-center justify-center mb-4">
              <Calendar className="w-10 h-10 text-haven-navy/30" />
            </div>
            <h3 className="text-xl font-semibold text-haven-navy mb-2">No Viewings Scheduled</h3>
            <p className="text-haven-muted mb-6 max-w-md mx-auto">
              You haven&apos;t scheduled any property viewings yet. Browse properties and book a viewing.
            </p>
          </div>
        )}
      </div>

      {data && <PageControls page={page} totalPages={data.pagination.totalPages} onChange={setPage} />}

      {viewing && (
        <Drawer
          title="Viewing Details" subtitle={<StatusTag status={viewing.status} />} open={drawer.isOpen} onClose={drawer.close}
          footer={viewing.status === "Scheduled" && (
            <Button variant="outline" className="text-red-700 hover:bg-red-50 hover:text-red-700" onClick={() => askCancel(viewing)}>Cancel Viewing</Button>
          )}
        >
          <Section title="Property"><ListingSummary listing={viewing.property_id} /></Section>
          <Facts items={[["Date", day(viewing.view_date)], ["Time", viewing.view_time], ["Requested on", format(new Date(viewing.createdAt), "d MMM yyyy")]]} />
          <Person title="Your contact details" name={viewing.name} email={viewing.email} phone={viewing.phone} />
        </Drawer>
      )}
      <ConfirmDialog ask={ask} onClose={() => setAsk(undefined)} />
    </div>
  );
};

export default ScheduleViewingPage;
