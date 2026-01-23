import { Badge } from "@/src/components/ui/badge";
import { MapPin, Tag } from "lucide-react";
import { Property } from "@/src/utils/properties";

interface PropertyHeaderProps {
  property: Property;
}

export const PropertyHeader = ({ property }: PropertyHeaderProps) => {
  const formatPrice = (price: number) => {
    if (property.status === "rent") {
      return `$${price.toLocaleString()}/month`;
    }
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(2)}M`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Badges */}
      <div className="flex flex-wrap gap-3">
        <Badge
          className={`px-4 py-2 text-sm font-semibold shadow-md ${
            property.status === "sale"
              ? "bg-[#235C47] text-white"
              : "bg-amber-500 text-white"
          }`}
        >
          <Tag className="w-3.5 h-3.5 mr-1.5" />
          For {property.status === "sale" ? "Sale" : "Rent"}
        </Badge>
        <Badge className="px-4 py-2 text-sm font-medium capitalize bg-[#F9F7F6] text-[#235C47] border border-[#235C47]/20 shadow-sm">
          {property.type}
        </Badge>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#235C47] leading-tight">
        {property.title}
      </h1>

      {/* Location */}
      <div className="flex items-center gap-2 text-[#235C47]/70">
        <div className="w-10 h-10 rounded-xl bg-[#235C47]/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-[#235C47]" />
        </div>
        <span className="text-lg">{property.location}</span>
      </div>

      {/* Price */}
      <div className="flex items-end gap-3">
        <p className="text-4xl sm:text-5xl font-serif font-bold text-[#235C47]">
          {formatPrice(property.price)}
        </p>
        {property.status === "rent" && (
          <span className="text-[#235C47]/60 mb-2">per month</span>
        )}
      </div>
    </div>
  );
};
