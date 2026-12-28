"use client";

import { ListingSummary, Person, Section, useLinkedItem, useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { fresh } from "@/src/components/leads/fields";
import { Drawer } from "@/src/components/ui/drawer";
import { BuyerListSkeleton } from "@/src/components/dashboard/skeletons";
import { PageState } from "@/src/components/dashboard/PageBanner";
import { useLazyGetRequestQuery } from "@/src/redux/features/Admin/Bookings/bookings";
import type { InfoRequest } from "@/src/types/inquiry.type";

import { useGetMyRequestViewingQuery } from "@/src/redux/features/Buyer/buyers";
import { useState } from "react";
import { format } from "date-fns";
import { MessageSquare, Building2, MapPin, Eye, Clock, CheckCircle, Mail, MailOpen, FileText, ArrowRight, Calendar } from "lucide-react";

const when = (date: string) => format(new Date(date), "d MMM yyyy, h:mm a");

const getStatusConfig = (status: string) => {
  switch (status) {
    case "unread":
      return {
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Mail,
        label: "Unread",
      };
    case "read":
      return {
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: MailOpen,
        label: "Read",
      };
    case "archived":
      return { color: "bg-gray-100 text-gray-700 border-gray-200", icon: FileText, label: "Archived" };
    case "responded":
      return {
        color: "bg-green-50 text-green-700 border-green-200",
        icon: CheckCircle,
        label: "Responded",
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

const RequestInfoPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching, refetch } = useGetMyRequestViewingQuery({ page, limit: 10 }, fresh);
  const drawer = useOpenRow<InfoRequest>(data?.data);
  const request = drawer.row;
  const [load] = useLazyGetRequestQuery();
  // The list may still show it as it was before the news.
  useLinkedItem(load, (row) => { drawer.open(row); void refetch(); });

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <MessageSquare className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">Information Requests</h1>
            <p className="text-white/95 mt-1">Track your property information requests</p>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        {!data ? (
          <PageState loading={isFetching} skeleton={<BuyerListSkeleton />} message="Your information requests could not be loaded." onRetry={refetch} />
        ) : data.data?.length > 0 ? (
          <div className="divide-y divide-haven-action/10">
            {data.data.map((row: InfoRequest) => {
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

                    {/* Request Details */}
                    <div className="flex flex-wrap items-center gap-4 xl:gap-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm text-haven-muted">
                          {new Date(row.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <StatusTag status={row.status} />

                      <button
                          aria-label={"View " + (row.property_id?.title ?? "details")}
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
              <MessageSquare className="w-10 h-10 text-haven-navy/30" />
            </div>
            <h3 className="text-xl font-semibold text-haven-navy mb-2">No Requests Yet</h3>
            <p className="text-haven-muted mb-6 max-w-md mx-auto">
              You haven&apos;t submitted any information requests yet. Browse properties and request more details.
            </p>
          </div>
        )}
      </div>

      {data && <PageControls page={page} totalPages={data.pagination.totalPages} onChange={setPage} />}

      {request && (
        <Drawer title="Request Details" subtitle={<StatusTag status={request.status} />} open={drawer.isOpen} onClose={drawer.close}>
          <Section title="Property"><ListingSummary listing={request.property_id} /></Section>
          <Section title="Your message">
            <p className="rounded-xl bg-haven-mist p-4 text-sm leading-relaxed whitespace-pre-line wrap-anywhere">{request.message}</p>
            <p className="text-xs text-haven-muted">Sent {when(request.createdAt)}</p>
          </Section>
          <Section title="Our reply">
            {request.replies?.length ? (
              <ul className="space-y-3">
                {request.replies.map((reply) => (
                  <li key={reply.sentAt} className="ml-6 rounded-xl bg-haven-action/10 p-4 text-sm">
                    <p className="leading-relaxed whitespace-pre-line wrap-anywhere">{reply.text}</p>
                    <p className="mt-2 text-xs text-haven-muted">{when(reply.sentAt)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-haven-muted">
                {request.status === "responded" ? "The agent marked your request as answered." : "No reply yet. We will notify you here and by email."}
              </p>
            )}
          </Section>
          <Person title="Your contact details" name={request.name} email={request.email} phone={request.phone} />
        </Drawer>
      )}
    </div>
  );
};

export default RequestInfoPage;
