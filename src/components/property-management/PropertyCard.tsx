import { Button } from "@/src/components/ui/button";
import Image from "next/image";
import { Property } from "@/src/utils/properties";
import { AvailabilityBadge } from "@/src/components/Property/AvailabilityBadge";
import { Pencil, Trash2, Eye } from "lucide-react";

interface PropertyCardProps {
  property: Property;
  onOpen: (property: Property) => void;
  onEdit: (property: Property) => void;
  onDelete: (property: Property) => void;
}

export const PropertyCard = ({
  property,
  onOpen,
  onEdit,
  onDelete,
}: PropertyCardProps) => {
  return (
    <div className="relative bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:border-haven-action/40 hover:shadow-md">
      <div className="p-4 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="relative w-full h-48 sm:w-48 sm:h-32 flex-shrink-0">
            <Image
              src={property.images?.[0] || property.image || "/cta.jpg"}
              alt={property.title}
              className="w-full h-full object-cover rounded-lg"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="min-w-0 flex-1 space-y-3 wrap-anywhere">
            <div className="flex flex-wrap justify-between items-start gap-2">
              <div>
                <h3 className="text-xl font-sans font-bold text-haven-navy">
                  {/* The button covers the card, so a click anywhere opens the details. */}
                  <button className="text-left after:absolute after:inset-0" onClick={() => onOpen(property)}>
                    {property.title}
                  </button>
                </h3>
                <p className="text-haven-muted">{property.location}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-haven-muted">
                  <AvailabilityBadge value={property.availability} />
                  {property.project && (
                    <span>
                      {property.project.name}
                      {property.unitNumber && " · Unit " + property.unitNumber}
                    </span>
                  )}
                </div>
              </div>
              <div className="relative z-10 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-haven-navy/20 text-haven-navy hover:bg-haven-deep/10"
                  aria-label={"Edit " + property.title}
                  onClick={() => onEdit(property)}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-haven-navy/20 text-haven-navy hover:bg-haven-deep/10"
                  aria-label={"Delete " + property.title}
                  onClick={() => onDelete(property)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <p className="text-2xl font-bold text-haven-navy">
              ${property.price.toLocaleString()}
              {property.status === "rent" ? "/month" : ""}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-haven-muted">
              {!!property.bedrooms && <span>{property.bedrooms} beds</span>}
              {!!property.bathrooms && <span>{property.bathrooms} baths</span>}
              <span>{property.area} sq ft</span>
              <span className="capitalize">{property.type}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-haven-muted">
              <Eye className="w-4 h-4" />
              <span>{property.views ?? 0} views</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
