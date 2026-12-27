/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { ViewingList } from "@/src/components/viewings/ViewingList";
import {
  useDeleteScheduleViewingMutation,
  useGetAllScheduleViewingQuery,
  useUpdateScheduleViewingMutation,
} from "@/src/redux/features/Admin/Bookings/bookings";
import { toast } from "sonner";
import { isManager } from "@/src/utils/roles";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";
import {
  Calendar,
  Loader2,
  AlertCircle,
} from "lucide-react";

const ViewingsManagement = () => {
  const [page, setPage] = useState(1);
  const canDelete = isManager(useAppSelector(selectCurrentUser)?.role);
  const {
    currentData: scheduledView,
    isFetching,
    isError,
  } = useGetAllScheduleViewingQuery({ page, limit: 10 });
  const [updateScheduleView] = useUpdateScheduleViewingMutation();
  const [deleteScheduleView] = useDeleteScheduleViewingMutation();

  const scheduledViewings =
    scheduledView?.data?.map((view: any) => ({
      id: view._id,
      propertyTitle: view.property_id?.title || "N/A",
      userName: view.name,
      userEmail: view.email,
      userPhone: view.phone,
      date: view.view_date
        ? new Date(view.view_date).toISOString().split("T")[0]
        : "",
      time: view.view_time,
      status: view.status,
      createdAt: view.createdAt,
    })) || [];

  const handleStatusChange = async (
    id: string,
    status: "Scheduled" | "Completed" | "Cancelled"
  ) => {
    try {
      const apiStatus = status.charAt(0).toUpperCase() + status.slice(1);
      await updateScheduleView({ id, status: apiStatus }).unwrap();
      toast.success("Status updated successfully");
    } catch (error) {
      console.error("Failed to update viewing status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteScheduleView(id).unwrap();
      if (page > 1 && scheduledViewings.length === 1) setPage(page - 1);
      toast.success("Viewing deleted successfully!");
    } catch (error: any) {
      toast.error(error?.data?.error || "Failed to delete viewing");
    }
  };

  if (isFetching && !scheduledView) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Viewings Management</h1>
              <p className="text-white/95 mt-1">Manage property viewing appointments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-haven-navy/10 p-16">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-haven-navy animate-spin mb-4" />
            <p className="text-haven-muted">Loading scheduled viewings...</p>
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
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Viewings Management</h1>
              <p className="text-white/95 mt-1">Manage property viewing appointments</p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-red-700 mb-2">Error Loading Viewings</h3>
          <p className="text-red-600">Unable to load viewing data. Please try refreshing the page.</p>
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
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">Viewings Management</h1>
              <p className="text-white/95 mt-1">Manage property viewing appointments</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <p className="text-xs text-white/90">Total Viewings</p>
              <p className="text-2xl font-bold">{scheduledView?.pagination.totalItems ?? scheduledViewings.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Viewings List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        <ViewingList
          viewings={scheduledViewings}
          onStatusChange={handleStatusChange}
          onDelete={canDelete ? handleDelete : undefined}
        />
      </div>
      <PageControls page={page} totalPages={scheduledView?.pagination.totalPages ?? 0} onChange={setPage} />
    </div>
  );
};

export default ViewingsManagement;
