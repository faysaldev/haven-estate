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
      <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />

        <div className="relative z-10 flex items-center gap-4">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">Scheduled Viewings</h1>
            <p className="text-white/70 mt-1">Manage your property viewing appointments</p>
          </div>
        </div>
      </div>

      {/* Viewings List */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        {isFetching && !data ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-10 h-10 text-[#235C47] animate-spin mb-4" />
            <p className="text-[#235C47]/70">Loading scheduled viewings...</p>
          </div>
        ) : data?.data && data.data.length > 0 ? (
          <div className="divide-y divide-[#235C47]/10">
            {data?.data.map((viewing: ScheduleViewing) => {
              const statusConfig = getStatusConfig(viewing.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={viewing._id}
                  className="p-6 hover:bg-[#F9F7F6]/50 transition-colors group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Property Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#235C47]/5 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-6 h-6 text-[#235C47]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg text-[#235C47] truncate group-hover:text-[#1a4a38] transition-colors">
                            {viewing.property_id?.title || "N/A"}
                          </h3>
                          {viewing.property_id?.location && (
                            <div className="flex items-center gap-1.5 text-sm text-[#235C47]/60 mt-1">
                              <MapPin className="w-4 h-4" />
                              <span className="truncate">{viewing.property_id.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Viewing Details */}
                    <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-[#235C47]/5 rounded-lg">
                        <Calendar className="w-4 h-4 text-[#235C47]/50" />
                        <span className="text-sm font-medium text-[#235C47]">
                          {new Date(viewing.view_date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span className="text-[#235C47]/40">|</span>
                        <Clock className="w-4 h-4 text-[#235C47]/50" />
                        <span className="text-sm font-medium text-[#235C47]">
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
                          className="flex items-center gap-2 px-4 py-2 bg-[#235C47]/5 hover:bg-[#235C47] text-[#235C47] hover:text-white rounded-xl transition-all duration-300 font-medium text-sm group/btn"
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
            <div className="w-20 h-20 mx-auto rounded-2xl bg-[#235C47]/5 flex items-center justify-center mb-4">
              <Calendar className="w-10 h-10 text-[#235C47]/30" />
            </div>
            <h3 className="text-xl font-semibold text-[#235C47] mb-2">No Viewings Scheduled</h3>
            <p className="text-[#235C47]/60 mb-6 max-w-md mx-auto">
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
            <div className="bg-gradient-to-r from-[#235C47] to-[#1a4a38] p-6 text-white">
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
              <div className="p-4 bg-[#F9F7F6] rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#235C47]/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-[#235C47]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium">Property</p>
                    <p className="font-semibold text-[#235C47]">
                      {selectedViewing.property_id?.title || "N/A"}
                    </p>
                    {selectedViewing.property_id?.location && (
                      <p className="text-sm text-[#235C47]/60">{selectedViewing.property_id.location}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">Date</p>
                  <p className="font-medium text-[#235C47]">
                    {new Date(selectedViewing.view_date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">Time</p>
                  <p className="font-medium text-[#235C47]">{selectedViewing.view_time}</p>
                </div>
              </div>

              {/* Status */}
              <div className="p-4 bg-[#F9F7F6] rounded-xl">
                <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-2">Status</p>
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
                <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium">Contact Information</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <User className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">{selectedViewing.name}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <Mail className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">{selectedViewing.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <Phone className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">{selectedViewing.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-[#235C47]/10">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full px-4 py-3 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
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
            <div className="p-6 border-b border-[#235C47]/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-sans font-bold text-[#235C47]">Cancel Viewing</h3>
                  <p className="text-sm text-[#235C47]/60">This action cannot be undone</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <p className="text-[#235C47]/80">
                Are you sure you want to cancel this viewing? You will need to schedule a new appointment if you change your mind.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-[#235C47]/10 flex gap-3">
              <button
                type="button"
                onClick={handleCancelModalClose}
                className="flex-1 px-4 py-3 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47]/5 transition-all duration-300"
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
