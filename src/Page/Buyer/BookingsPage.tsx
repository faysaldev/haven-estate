"use client";

import { PageControls } from "@/src/components/dashboard/PageControls";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useGetMyBookingRequestQuery,
  useCompleteBookingMutation,
} from "@/src/redux/features/Buyer/buyers";
import {
  CreditCard,
  Calendar,
  MapPin,
  Eye,
  X,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Building2,
  Loader2,
  Phone,
  Mail,
  User,
  ArrowRight,
  DollarSign,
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

interface Booking {
  _id: string;
  author: string;
  id: string;
  property: Property | null;
  date: string;
  status:
    | "pending"
    | "confirmed"
    | "completed"
    | "cancelled"
    | "Scheduled"
    | "Completed"
    | "Cancelled";
  amount: number;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const BookingsPage = () => {
  const [page, setPage] = useState(1);
  const { currentData: data, isFetching } = useGetMyBookingRequestQuery({ page, limit: 10 });
  const [updateBooking, { isLoading: isUpdating }] =
    useCompleteBookingMutation();
  const router = useRouter();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showModal, setShowModal] = useState(false);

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

  const handleViewDetails = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const handleMakeCompleted = async () => {
    if (selectedBooking) {
      try {
        await updateBooking({
          id: selectedBooking._id,
        }).unwrap();
        setShowModal(false);
      } catch (error) {
        console.error("Failed to update booking status:", error);
      }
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
            <CreditCard className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-bold">
              My Bookings
            </h1>
            <p className="text-white/70 mt-1">
              View and manage your property bookings
            </p>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        {isFetching && !data ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-10 h-10 text-[#235C47] animate-spin mb-4" />
            <p className="text-[#235C47]/70">Loading your bookings...</p>
          </div>
        ) : data?.data && data.data.length > 0 ? (
          <div className="divide-y divide-[#235C47]/10">
            {data?.data.map((booking: Booking) => {
              const statusConfig = getStatusConfig(booking.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={booking._id}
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
                            {booking.property?.title ?? "Listing removed"}
                          </h3>
                          <div className="flex items-center gap-1.5 text-sm text-[#235C47]/60 mt-1">
                            <MapPin className="w-4 h-4" />
                            <span className="truncate">
                              {booking.property?.location ?? "Location unavailable"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#235C47]/50" />
                        <span className="text-sm text-[#235C47]/70">
                          {new Date(booking.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#235C47]/50" />
                        <span className="font-semibold text-[#235C47]">
                          ${booking.amount.toLocaleString()}
                        </span>
                      </div>

                      <div
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color}`}
                      >
                        <StatusIcon className="w-4 h-4" />
                        {statusConfig.label}
                      </div>

                      <button
                        onClick={() => handleViewDetails(booking)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#235C47]/5 hover:bg-[#235C47] text-[#235C47] hover:text-white rounded-xl transition-all duration-300 font-medium text-sm group/btn"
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
            <div className="w-20 h-20 mx-auto rounded-2xl bg-[#235C47]/5 flex items-center justify-center mb-4">
              <CreditCard className="w-10 h-10 text-[#235C47]/30" />
            </div>
            <h3 className="text-xl font-semibold text-[#235C47] mb-2">
              No Bookings Yet
            </h3>
            <p className="text-[#235C47]/60 mb-6 max-w-md mx-auto">
              You haven&apos;t made any property bookings yet. Browse our
              properties and make your first booking.
            </p>
            <button
              onClick={() => router.push("/listings")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Building2 className="w-5 h-5" />
              Browse Properties
            </button>
          </div>
        )}
      </div>

      {data && <PageControls page={page} totalPages={data.pagination.totalPages} onChange={setPage} />}

      {/* Booking Details Modal */}
      {showModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden animate-[scaleIn_0.3s_ease-out] shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#235C47] to-[#1a4a38] p-6 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-sans font-bold">
                  Booking Details
                </h3>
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
                    <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium">
                      Property
                    </p>
                    <p className="font-semibold text-[#235C47]">
                      {selectedBooking.property?.title ?? "Listing removed"}
                    </p>
                    <p className="text-sm text-[#235C47]/60">
                      {selectedBooking.property?.location ?? "Location unavailable"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">
                    Booking ID
                  </p>
                  <p className="font-medium text-[#235C47] text-sm truncate">
                    {selectedBooking.id}
                  </p>
                </div>
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">
                    Date
                  </p>
                  <p className="font-medium text-[#235C47]">
                    {new Date(selectedBooking.date).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                  </p>
                </div>
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">
                    Amount
                  </p>
                  <p className="font-bold text-xl text-[#235C47]">
                    ${selectedBooking.amount.toLocaleString()}
                  </p>
                </div>
                <div className="p-4 bg-[#F9F7F6] rounded-xl">
                  <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium mb-1">
                    Status
                  </p>
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium border ${getStatusConfig(selectedBooking.status).color}`}
                  >
                    {(() => {
                      const config = getStatusConfig(selectedBooking.status);
                      const Icon = config.icon;
                      return <Icon className="w-3.5 h-3.5" />;
                    })()}
                    {getStatusConfig(selectedBooking.status).label}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <p className="text-xs text-[#235C47]/50 uppercase tracking-wider font-medium">
                  Contact Information
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <User className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">
                      {selectedBooking.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <Mail className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">
                      {selectedBooking.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F9F7F6] rounded-xl">
                    <Phone className="w-5 h-5 text-[#235C47]/50" />
                    <span className="text-[#235C47]">
                      {selectedBooking.phone}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-[#235C47]/10 flex gap-3">
              {(selectedBooking.status.toLowerCase() === "confirmed" ||
                selectedBooking.status.toLowerCase() === "scheduled") && (
                <button
                  type="button"
                  onClick={handleMakeCompleted}
                  disabled={isUpdating}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 disabled:opacity-50"
                >
                  {isUpdating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CheckCircle className="w-5 h-5" />
                  )}
                  {isUpdating ? "Updating..." : "Mark as Completed"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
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

export default BookingsPage;
