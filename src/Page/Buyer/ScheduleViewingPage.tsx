"use client";

import { PageControls } from "@/src/components/dashboard/PageControls";

import {
  useGetMyScheduleViewingQuery,
  useCancelScheduleViewingMutation,
} from "@/src/redux/features/Buyer/buyers";
import { useState } from "react";
import {
  Calendar,
  Building2,
  MapPin,
  Eye,
  X,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Phone,
  Mail,
  User,
  AlertTriangle,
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

interface ScheduleViewing {
  _id: string;
  author: string;
  name: string;
  email: string;
  phone: string;
  view_date: string;
  view_time: string;
  property_id: Property | null;
  status: "Scheduled" | "Completed" | "Cancelled";
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const ScheduleViewingPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching } = useGetMyScheduleViewingQuery({ page, limit: 10 });
  const [cancelScheduleViewing, { isLoading: isCancelling }] = useCancelScheduleViewingMutation();
  const [selectedViewing, setSelectedViewing] = useState<ScheduleViewing | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [viewingToCancel, setViewingToCancel] = useState<string | null>(null);

  const handleViewDetails = (viewing: ScheduleViewing) => {
    setSelectedViewing(viewing);
    setShowModal(true);
  };

  const handleCancelClick = (id: string) => {
    setViewingToCancel(id);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (viewingToCancel) {
      try {
        await cancelScheduleViewing(viewingToCancel).unwrap();
        setShowCancelModal(false);
        setViewingToCancel(null);
      } catch (error) {
        console.error("Failed to cancel viewing:", error);
      }
    }
  };

  const handleCancelModalClose = () => {
    setShowCancelModal(false);
    setViewingToCancel(null);
  };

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
        {isFetching && !data ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-10 h-10 text-haven-navy animate-spin mb-4" />
            <p className="text-haven-muted">Loading scheduled viewings...</p>
          </div>
        ) : data?.data && data.data.length > 0 ? (
          <div className="divide-y divide-haven-action/10">
            {data?.data.map((viewing: ScheduleViewing) => {
              const statusConfig = getStatusConfig(viewing.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={viewing._id}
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
                            {viewing.property_id?.title || "N/A"}
                          </h3>
                          {viewing.property_id?.location && (
                            <div className="flex items-center gap-1.5 text-sm text-haven-muted mt-1">
                              <MapPin className="w-4 h-4" />
                              <span className="truncate">{viewing.property_id.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Viewing Details */}
                    <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-haven-deep/5 rounded-lg">
                        <Calendar className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm font-medium text-haven-navy">
                          {new Date(viewing.view_date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span className="text-haven-navy/40">|</span>
                        <Clock className="w-4 h-4 text-haven-muted" />
                        <span className="text-sm font-medium text-haven-navy">
                          {viewing.view_time}
                        </span>
                      </div>

                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        {statusConfig.label}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(viewing)}
                          className="flex items-center gap-2 px-4 py-2 bg-haven-deep/5 hover:bg-haven-action text-haven-navy hover:text-white rounded-xl transition-all duration-300 font-medium text-sm group/btn"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>

                        {viewing.status !== "Cancelled" && viewing.status !== "Completed" && (
                          <button
                            onClick={() => handleCancelClick(viewing._id)}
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

      {/* Viewing Details Modal */}
      {showModal && selectedViewing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden animate-[scaleIn_0.3s_ease-out] shadow-2xl">
            {/* Modal Header */}
            <div className="bg-haven-navy p-6 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-sans font-bold">Viewing Details</h3>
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
                      {selectedViewing.property_id?.title || "N/A"}
                    </p>
                    {selectedViewing.property_id?.location && (
                      <p className="text-sm text-haven-muted">{selectedViewing.property_id.location}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-haven-mist rounded-xl">
                  <p className="text-xs text-haven-muted uppercase tracking-wider font-medium mb-1">Date</p>
                  <p className="font-medium text-haven-navy">
                    {new Date(selectedViewing.view_date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="p-4 bg-haven-mist rounded-xl">
                  <p className="text-xs text-haven-muted uppercase tracking-wider font-medium mb-1">Time</p>
                  <p className="font-medium text-haven-navy">{selectedViewing.view_time}</p>
                </div>
              </div>

              {/* Status */}
              <div className="p-4 bg-haven-mist rounded-xl">
                <p className="text-xs text-haven-muted uppercase tracking-wider font-medium mb-2">Status</p>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${getStatusConfig(selectedViewing.status).color}`}>
                  {(() => {
                    const config = getStatusConfig(selectedViewing.status);
                    const Icon = config.icon;
                    return <Icon className="w-4 h-4" />;
                  })()}
                  {getStatusConfig(selectedViewing.status).label}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <p className="text-xs text-haven-muted uppercase tracking-wider font-medium">Contact Information</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <User className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedViewing.name}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <Mail className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedViewing.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-haven-mist rounded-xl">
                    <Phone className="w-5 h-5 text-haven-muted" />
                    <span className="text-haven-navy">{selectedViewing.phone}</span>
                  </div>
                </div>
              </div>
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

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden animate-[scaleIn_0.3s_ease-out] shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-haven-navy/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-sans font-bold text-haven-navy">Cancel Viewing</h3>
                  <p className="text-sm text-haven-muted">This action cannot be undone</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <p className="text-haven-navy/80">
                Are you sure you want to cancel this viewing? You will need to schedule a new appointment if you change your mind.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-haven-navy/10 flex gap-3">
              <button
                type="button"
                onClick={handleCancelModalClose}
                className="flex-1 px-4 py-3 border-2 border-haven-navy/20 text-haven-navy rounded-xl font-semibold hover:bg-haven-deep/5 transition-all duration-300"
              >
                Keep Viewing
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                disabled={isCancelling}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 disabled:opacity-50"
              >
                {isCancelling ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <XCircle className="w-5 h-5" />
                )}
                {isCancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleViewingPage;
