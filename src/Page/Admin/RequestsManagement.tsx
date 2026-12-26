/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { toast } from "sonner";
import { useState } from "react";
import { RequestList } from "@/src/components/requests/RequestList";
import {
  useDeleteRequestMutation,
  useGetAllRequestViewingQuery,
  useUpdateRequestViewingMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import {
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
} from "lucide-react";

const RequestsManagement = () => {
  const [page, setPage] = useState(1);
  const [remove] = useDeleteRequestMutation();
  const {
    currentData: requestViewing,
    isFetching,
    isError,
  } = useGetAllRequestViewingQuery({ page, limit: 10 });
  const [updateRequestView] = useUpdateRequestViewingMutation();

  const mapStatus = (apiStatus: string): "pending" | "read" | "responded" | "archived" => {
    const status = apiStatus.toLowerCase();
    switch (status) {
      case "responded":
      case "read":
      case "archived":
        return status;
      default:
        return "pending";
    }
  };

  const infoRequests =
    requestViewing?.data?.map((request: any) => ({
      id: request._id,
      propertyTitle: request.property_id?.title || "N/A",
      userName: request.name,
      userEmail: request.email,
      userPhone: request.phone,
      message: request.message,
      status: mapStatus(request.status),
      createdAt: request.createdAt,
    })) || [];

  const pagination = requestViewing?.pagination || {
    currentPage: 1,
    totalPages: 1,
    totalItems: infoRequests.length,
    itemsPerPage: 10,
  };

  const handleStatusChange = async (
    id: string,
    status: "pending" | "responded"
  ) => {
    try {
      let apiStatus = "unread";
      if (status === "responded") {
        apiStatus = "responded";
      }
      await updateRequestView({ id, body: { status: apiStatus } }).unwrap();
    } catch {
      toast.error("Failed to update request status.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this request?")) return;
    try {
      await remove(id).unwrap();
      if (page > 1 && infoRequests.length === 1) setPage(page - 1);
      toast.success("Request deleted.");
    } catch {
      toast.error("Could not delete this request. Try again.");
    }
  };

  if (isFetching && !requestViewing) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Requests Management</h1>
              <p className="text-white/70 mt-1">Manage property information requests</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#235C47]/10 p-16">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-[#235C47] animate-spin mb-4" />
            <p className="text-[#235C47]/70">Loading requests...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Requests Management</h1>
              <p className="text-white/70 mt-1">Manage property information requests</p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-red-700 mb-2">Error Loading Requests</h3>
          <p className="text-red-600">Unable to load request data. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Requests Management</h1>
              <p className="text-white/70 mt-1">Manage property information requests</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <p className="text-xs text-white/60">Total Requests</p>
              <p className="text-2xl font-bold">{pagination.totalItems}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-2xl border border-[#235C47]/10 overflow-hidden">
        <RequestList
          requests={infoRequests}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-[#235C47]/10 p-4">
          <p className="text-sm text-[#235C47]/70">
            Showing page <span className="font-semibold text-[#235C47]">{pagination.currentPage}</span> of{" "}
            <span className="font-semibold text-[#235C47]">{pagination.totalPages}</span>
            <span className="text-[#235C47]/50"> ({pagination.totalItems} total requests)</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page <= 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                page <= 1
                  ? "bg-[#235C47]/5 text-[#235C47]/30 cursor-not-allowed"
                  : "bg-[#235C47]/5 text-[#235C47] hover:bg-[#235C47] hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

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
                        ? "bg-[#235C47] text-white"
                        : "bg-[#235C47]/5 text-[#235C47] hover:bg-[#235C47]/10"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, pagination.totalPages || 1))}
              disabled={page >= (pagination.totalPages || 1)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                page >= (pagination.totalPages || 1)
                  ? "bg-[#235C47]/5 text-[#235C47]/30 cursor-not-allowed"
                  : "bg-[#235C47]/5 text-[#235C47] hover:bg-[#235C47] hover:text-white"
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

export default RequestsManagement;
