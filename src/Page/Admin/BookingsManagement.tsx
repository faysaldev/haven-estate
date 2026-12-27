/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { toast } from "sonner";
import { apiError } from "@/src/utils/apiError";
import { isManager } from "@/src/utils/roles";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import { useState } from "react";
import { BookingList } from "@/src/components/booking-management/BookingList";
import {
  useDeleteBookingMutation,
  useGetAllBookingRequestQuery,
  useUpdateBookingRequestMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import {
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
} from "lucide-react";

const BookingsManagement = () => {
  const [page, setPage] = useState(1);
  const canManage = isManager(useAppSelector(selectCurrentUser)?.role);
  const [remove] = useDeleteBookingMutation();

  const {
    currentData: bookingViewing,
    isFetching,
    isError,
  } = useGetAllBookingRequestQuery({ page, limit: 10 });
  const [updateBookingView] = useUpdateBookingRequestMutation();

  const mapStatus = (
    apiStatus: string
  ): "pending" | "confirmed" | "completed" | "cancelled" => {
    switch (apiStatus.toLowerCase()) {
      case "completed":
        return "completed";
      case "cancelled":
        return "cancelled";
      case "confirmed":
        return "confirmed";
      default:
        return "pending";
    }
  };

  // Map API data to Booking interface
  const bookings =
    bookingViewing?.data?.map((booking: any) => ({
      id: booking._id,
      propertyTitle: booking.property?.title || "N/A",
      userName: booking.name,
      userEmail: booking.email,
      userPhone: booking.phone,
      moveInDate: booking.date
        ? new Date(booking.date).toISOString().split("T")[0]
        : "",
      amount: booking.amount,
      awaitingPayment: booking.awaitingPayment,
      status: mapStatus(booking.status),
      createdAt: booking.createdAt,
    })) || [];

  const pagination = bookingViewing?.pagination || {
    currentPage: 1,
    totalPages: 1,
    totalItems: bookings.length,
    itemsPerPage: 10,
  };

  const handleStatusChange = async (
    id: string,
    status: "pending" | "confirmed" | "completed" | "cancelled"
  ) => {
    if (status === "cancelled" &&
        !confirm("Cancel this booking? The property becomes available again. Any payment must be refunded in Stripe."))
      return;
    try {
      await updateBookingView({ id, status }).unwrap();
    } catch (error) {
      toast.error(apiError(error, "Could not update this booking. Check its payment status and try again."));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    try {
      await remove(id).unwrap();
      if (page > 1 && bookings.length === 1) setPage(page - 1);
      toast.success("Booking deleted.");
    } catch (error) {
      toast.error(apiError(error, "Could not delete this booking. Try again."));
    }
  };

  if (isFetching && !bookingViewing) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Bookings Management</h1>
              <p className="text-white/95 mt-1">Manage property bookings and reservations</p>
            </div>
          </div>
        </div>

        {/* Loading State */}
        <div className="bg-white rounded-2xl border border-haven-navy/10 p-16">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-haven-navy animate-spin mb-4" />
            <p className="text-haven-muted">Loading bookings...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Bookings Management</h1>
              <p className="text-white/95 mt-1">Manage property bookings and reservations</p>
            </div>
          </div>
        </div>

        {/* Error State */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-red-700 mb-2">Error Loading Bookings</h3>
          <p className="text-red-600">Unable to load booking data. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Bookings Management</h1>
              <p className="text-white/95 mt-1">Manage property bookings and reservations</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <p className="text-xs text-white/90">Total Bookings</p>
              <p className="text-2xl font-bold">{pagination.totalItems}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        <BookingList
          bookings={bookings}
          canManage={canManage}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-haven-navy/10 p-4">
          <p className="text-sm text-haven-muted">
            Showing page <span className="font-semibold text-haven-navy">{pagination.currentPage}</span> of{" "}
            <span className="font-semibold text-haven-navy">{pagination.totalPages}</span>
            <span className="text-haven-muted"> ({pagination.totalItems} total bookings)</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page <= 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                page <= 1
                  ? "bg-haven-deep/5 text-haven-navy/30 cursor-not-allowed"
                  : "bg-haven-deep/5 text-haven-navy hover:bg-haven-action hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            {/* Page Numbers */}
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum;
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-10 h-10 rounded-xl font-medium transition-all duration-300 ${
                      page === pageNum
                        ? "bg-haven-action text-white"
                        : "bg-haven-deep/5 text-haven-navy hover:bg-haven-deep/10"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() =>
                setPage((prev) => Math.min(prev + 1, pagination.totalPages || 1))
              }
              disabled={page >= (pagination.totalPages || 1)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                page >= (pagination.totalPages || 1)
                  ? "bg-haven-deep/5 text-haven-navy/30 cursor-not-allowed"
                  : "bg-haven-deep/5 text-haven-navy hover:bg-haven-action hover:text-white"
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsManagement;
