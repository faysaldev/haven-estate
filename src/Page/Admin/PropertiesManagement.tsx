"use client";

import { useState } from "react";
import { Building2, Plus } from "lucide-react";
import { ConfirmDialog } from "@/src/components/dashboard/ConfirmDialog";
import { useOpenRow } from "@/src/components/dashboard/inquiries";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { PropertiesSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Choice, fresh, panel, SearchBox } from "@/src/components/leads/fields";
import { PropertyCard } from "@/src/components/property-management/PropertyCard";
import { PropertyDrawer } from "@/src/components/property-management/PropertyDrawer";
import { PropertyDialog } from "@/src/components/property-management/PropertyForm";
import { Button } from "@/src/components/ui/button";
import { useDeletePropertiesMutation, useGetAdminPropertiesQuery } from "@/src/redux/features/Admin/Properties/propertiesApi";
import { availabilityLabels, type Property } from "@/src/utils/properties";

export default function PropertiesManagement() {
  const [page, setPage] = useState(1);
  const [availability, setAvailability] = useState("all");
  const [search, setSearch] = useState("");
  const { data, currentData, refetch, isFetching } = useGetAdminPropertiesQuery({
    page, limit: 10, search: search || undefined, availability: availability === "all" ? undefined : availability,
  }, fresh);
  const [remove] = useDeletePropertiesMutation();
  const drawer = useOpenRow(currentData?.data);
  // The property stays set while the form closes, so its title does not flicker.
  const [form, setForm] = useState<{ open: boolean; property?: Property }>({ open: false });
  const [deleting, setDeleting] = useState<Property>();

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Building2} title="Properties Management" description="Manage all property listings"
        count={{ label: "Total Properties", value: data?.pagination.totalItems }} loading={isFetching}
      />
      <div className="flex flex-wrap items-center gap-3">
        <SearchBox label="Search title, location or feature" value="" onSearch={(text) => { setSearch(text); setPage(1); }} />
        <Choice
          label="Filter by availability" value={availability} options={{ all: "All properties", ...availabilityLabels }}
          onChange={(value) => { setAvailability(value); setPage(1); }}
        />
        <Button className="ml-auto rounded-xl px-6 py-3 h-auto" onClick={() => setForm({ open: true })}>
          <Plus className="w-5 h-5" /> Add Property
        </Button>
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<PropertiesSkeleton />} message="Properties could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <div className={panel + " p-16 text-center text-haven-muted"}>
          {search || availability !== "all" ? "No properties match." : "No properties yet. Add your first one."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {currentData.data.map((property) => (
            <PropertyCard
              key={property._id} property={property} onOpen={drawer.open} onDelete={setDeleting}
              onEdit={(chosen) => setForm({ open: true, property: chosen })}
            />
          ))}
        </div>
      )}
      {currentData && <PageControls page={page} totalPages={currentData.pagination.totalPages} onChange={setPage} />}

      <PropertyDrawer
        property={drawer.row} open={drawer.isOpen} onClose={drawer.close}
        onEdit={() => setForm({ open: true, property: drawer.row })} onDelete={() => setDeleting(drawer.row)}
      />
      <PropertyDialog {...form} onClose={() => setForm({ ...form, open: false })} />
      <ConfirmDialog
        onClose={() => setDeleting(undefined)}
        ask={deleting && {
          title: "Delete this property?",
          text: "This cannot be undone. Past bookings and requests are kept. A property with an active booking or a deal can't be deleted.",
          button: "Delete", done: "Property deleted",
          about: { name: deleting.title, note: deleting.location, image: deleting.images[0] || "/cta.jpg" },
          run: async () => {
            await remove(deleting._id).unwrap();
            drawer.close();
            if (page > 1 && currentData?.data.length === 1) setPage(page - 1);
          },
        }}
      />
    </div>
  );
}
