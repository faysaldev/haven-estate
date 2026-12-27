"use client";

import { PageControls } from "@/src/components/dashboard/PageControls";

import { useGetMyRequestViewingQuery } from "@/src/redux/features/Buyer/buyers";
import { useState } from "react";
import {
  MessageSquare,
  Building2,
  MapPin,
  Eye,
  X,
  Clock,
  CheckCircle,
  Mail,
  MailOpen,
  Loader2,
  Phone,
  User,
  FileText,
  ArrowRight,
  Calendar,
} from "lucide-react";

interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  type: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  createdAt: string;
}

interface RequestInfo {
  _id: string;
  author: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  property_id: Property | null;
  status: "unread" | "read" | "responded" | "archived";
  replies?: { text: string; sentAt: string }[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const RequestInfoPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching } = useGetMyRequestViewingQuery({ page, limit: 10 });
  const [selectedRequest, setSelectedRequest] = useState<RequestInfo | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleViewDetails = (request: RequestInfo) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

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
        {isFetching && !data ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-10 h-10 text-haven-navy animate-spin mb-4" />
            <p className="text-haven-muted">Loading your requests...</p>
          </div>
        ) : data?.data && data.data.length > 0 ? (
          <div className="divide-y divide-haven-action/10">
            {data?.data.map((request: RequestInfo) => {
              const statusConfig = getStatusConfig(request.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={request._id}
                  className="p-6 hover:bg-haven-mist/50 transition-colors group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Property Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-haven-deep/5 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-6 h-6 text-haven-navy" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg text-haven-navy truncate group-hover:text-haven-navy transition-colors">
                            {request.property_id?.title || "N/A"}
                          </h3>
                          {request.property_id?.location && (
                            <div className="flex items-center gap-1.5 text-sm text-haven-muted mt-1">
                              <MapPin className="w-4 h-4" />
                              <span className="truncate">{request.property_id.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Request Details */}
                    <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm text-haven-muted">
                          {new Date(request.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        {statusConfig.label}
                      </div>

                      <button
                        onClick={() => handleViewDetails(request)}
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

      {/* Request Details Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden animate-[scaleIn_0.3s_ease-out] shadow-2xl">
            {/* Modal Header */}
            <div className="bg-haven-navy p-6 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-sans font-bold">Request Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Property */}
              <div className="p-4 bg-haven-mist rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-haven-deep/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-haven-navy" />
                  </div>
                  <div>
                    <p className="text-xs text-haven-muted uppercase tracking-wider font-medium">Property</p>
                    <p className="font-semibold text-haven-navy">
                      {selectedRequest.property_id?.title || "N/A"}
                    </p>
                    {selectedRequest.property_id?.location && (
                      <p className="text-sm text-haven-muted">{selectedRequest.property_id.location}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-haven-mist rounded-xl">
                  <p className="text-xs text-haven-muted uppercase tracking-wider font-medium mb-1">Date</p>
                  <p className="font-medium text-haven-navy">
                    {new Date(selectedRequest.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="p-4 bg-haven-mist rounded-xl">
                  <p className="text-xs text-haven-muted uppercase tracking-wider font-medium mb-1">Status</p>
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium border ${getStatusConfig(selectedRequest.status).color}`}>
                    {(() => {
                      const config = getStatusConfig(selectedRequest.status);
                      const Icon = config.icon;
                      return <Icon className="w-3.5 h-3.5" />;
                    })()}
                    {getStatusConfig(selectedRequest.status).label}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <p className="text-xs text-haven-muted uppercase tracking-wider font-medium">Your Contact Information</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <User className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedRequest.name}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <Mail className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedRequest.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <Phone className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedRequest.phone}</span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-3">
                <p className="text-xs text-haven-muted uppercase tracking-wider font-medium">Your Message</p>
                <div className="flex items-start gap-3 p-4 bg-haven-mist rounded-xl">
                  <FileText className="w-5 h-5 text-haven-muted flex-shrink-0 mt-0.5" />
                  <p className="text-haven-navy/80 leading-relaxed">{selectedRequest.message}</p>
                </div>
              </div>

              {/* Feedback Section */}
              {selectedRequest.status === "responded" && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="font-semibold text-green-700">Response Received</p>
                  </div>
                  {selectedRequest.replies?.length ? selectedRequest.replies.map((reply) => (
                    <p key={reply.sentAt} className="mt-2 text-green-800 text-sm whitespace-pre-line wrap-anywhere">{reply.text}</p>
                  )) : (
                    <p className="text-green-700/80 text-sm">
                      The agent marked your request as answered.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-haven-navy/10">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full px-4 py-3 border-2 border-haven-navy/20 text-haven-navy rounded-xl font-semibold hover:bg-haven-action hover:text-white hover:border-haven-action transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestInfoPage;
