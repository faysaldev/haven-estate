"use client";
import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Building2,
  Loader2,
  AlertCircle,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { PropertyList } from "@/src/components/property-management/PropertyList";
import { PropertyForm } from "@/src/components/property-management/PropertyForm";
import {
  useDeletePropertiesMutation,
  useGetAdminPropertiesQuery,
} from "@/src/redux/features/Admin/Properties/propertiesApi";
import { availabilityLabels, type Property } from "@/src/utils/properties";
import { apiError } from "@/src/utils/apiError";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

const PropertiesManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [availability, setAvailability] = useState("all");
  const [deleteProperties, { isLoading: isDeleting }] =
    useDeletePropertiesMutation();
  const {
    currentData: allProperties,
    isFetching,
    isError,
  } = useGetAdminPropertiesQuery({
    page: currentPage,
    limit: 10,
    availability: availability === "all" ? undefined : availability,
  });

  const pagination = allProperties?.pagination || {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  };

  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<string | null>(null);

  const handleAddProperty = () => {
    setEditingProperty(null);
    setIsAddDialogOpen(true);
  };

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setIsAddDialogOpen(true);
  };

  const handleSave = () => {
    setIsAddDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setPropertyToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (propertyToDelete) {
      try {
        await deleteProperties(propertyToDelete).unwrap();
        if (currentPage > 1 && allProperties?.data.length === 1) setCurrentPage(currentPage - 1);
        setDeleteModalOpen(false);
        setPropertyToDelete(null);
      } catch (error) {
        toast.error(apiError(error, "Failed to delete property. Please try again."));
        setDeleteModalOpen(false);
        setPropertyToDelete(null);
      }
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalOpen(false);
    setPropertyToDelete(null);
  };

  const handleCancel = () => {
    setIsAddDialogOpen(false);
    setEditingProperty(null);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (isFetching && !allProperties) {
    return (
      <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
        {/* Header */}
        <div className="haven-banner relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">
                Properties Management
              </h1>
              <p className="text-white/95 mt-1">Manage all property listings</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-haven-navy/10 p-16">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-haven-navy animate-spin mb-4" />
            <p className="text-haven-muted">Loading properties...</p>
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
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">
                Properties Management
              </h1>
              <p className="text-white/95 mt-1">Manage all property listings</p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-red-700 mb-2">
            Error Loading Properties
          </h3>
          <p className="text-red-600">
            Unable to load property data. Please try refreshing the page.
          </p>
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
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-sans font-bold">
                Properties Management
              </h1>
              <p className="text-white/95 mt-1">Manage all property listings</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <p className="text-xs text-white/90">Total Properties</p>
              <p className="text-2xl font-bold">{pagination.totalItems}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Select
          value={availability}
          onValueChange={(value) => {
            setAvailability(value);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger aria-label="Filter by availability" className="min-w-44 bg-white border-haven-navy/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white border-haven-navy/20">
            <SelectItem value="all">All properties</SelectItem>
            {Object.entries(availabilityLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={handleAddProperty}
              className="flex items-center gap-2 bg-haven-action hover:bg-haven-navy hover:shadow-lg hover:shadow-haven-navy/30 text-white rounded-xl px-6 py-3 h-auto transition-all duration-300"
            >
              <Plus className="w-5 h-5" />
              Add Property
            </Button>
          </DialogTrigger>
          <DialogContent className="md:max-w-[850px] max-h-[90vh] overflow-y-auto border border-haven-navy/10 bg-white rounded-2xl">
            <DialogHeader className="border-b border-haven-navy/10 pb-4">
              <DialogTitle className="text-2xl font-sans text-haven-navy">
                {editingProperty ? "Edit Property" : "Add New Property"}
              </DialogTitle>
            </DialogHeader>
            <PropertyForm
              property={editingProperty || undefined}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Properties List */}
      <div className="bg-white rounded-2xl border border-haven-navy/10 overflow-hidden">
        <PropertyList
          properties={allProperties?.data || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-haven-navy/10 p-4">
          <p className="text-sm text-haven-muted">
            Showing{" "}
            <span className="font-semibold text-haven-navy">
              {(pagination.currentPage - 1) * pagination.itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-haven-navy">
              {Math.min(
                pagination.currentPage * pagination.itemsPerPage,
                pagination.totalItems,
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-haven-navy">
              {pagination.totalItems}
            </span>{" "}
            properties
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                currentPage === 1
                  ? "bg-haven-deep/5 text-haven-navy/30 cursor-not-allowed"
                  : "bg-haven-deep/5 text-haven-navy hover:bg-haven-action hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {Array.from(
                { length: Math.min(5, pagination.totalPages) },
                (_, i) => {
                  let pageNum;
                  if (pagination.totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= pagination.totalPages - 2) {
                    pageNum = pagination.totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 rounded-xl font-medium transition-all duration-300 ${
                        currentPage === pageNum
                          ? "bg-haven-action text-white"
                          : "bg-haven-deep/5 text-haven-navy hover:bg-haven-deep/10"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                },
              )}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pagination.totalPages}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                currentPage === pagination.totalPages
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

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden animate-[scaleIn_0.3s_ease-out] shadow-2xl">
            <div className="p-6 border-b border-haven-navy/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-sans font-bold text-haven-navy">
                    Delete Property
                  </h3>
                  <p className="text-sm text-haven-muted">
                    This action cannot be undone
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-haven-navy/80">
                Are you sure you want to delete this property? Past bookings
                and requests are kept. A property with an active booking
                can{`'`}t be deleted.
              </p>
            </div>

            <div className="p-6 border-t border-haven-navy/10 flex gap-3">
              <button
                type="button"
                onClick={handleCancelDelete}
                className="flex-1 px-4 py-3 border-2 border-haven-navy/20 text-haven-navy rounded-xl font-semibold hover:bg-haven-deep/5 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 disabled:opacity-50"
              >
                {isDeleting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Trash2 className="w-5 h-5" />
                )}
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertiesManagement;
