import { Badge } from "@/src/components/ui/badge";
import { MapPin, Tag, DollarSign, TrendingUp } from "lucide-react";
import { Property } from "@/src/utils/properties";

interface PropertyHeaderProps {
  property: Property;
}

export const PropertyHeader = ({ property }: PropertyHeaderProps) => {
  const formatPrice = (price: number) => {
    if (property.status === "rent") {
      return `$${price.toLocaleString()}`;
    }
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(2)}M`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Badges Row */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge
          className={`px-4 py-2 text-sm font-semibold shadow-md border-0 ${
            property.status === "sale"
              ? "bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white"
              : "bg-gradient-to-r from-amber-500 to-amber-600 text-white"
          }`}
        >
          <Tag className="w-3.5 h-3.5 mr-1.5" />
          For {property.status === "sale" ? "Sale" : "Rent"}
        </Badge>

        <Badge className="px-4 py-2 text-sm font-medium capitalize bg-[#F9F7F6] text-[#235C47] border border-[#235C47]/20 shadow-sm hover:bg-[#235C47]/5 transition-colors">
          {property.type}
        </Badge>

        {property.impressions && property.impressions > 100 && (
          <Badge className="px-4 py-2 text-sm font-medium bg-rose-50 text-rose-600 border border-rose-200">
            <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
            Popular
          </Badge>
        )}
      </div>

      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#235C47] leading-tight">
          {property.title}
        </h1>

        {/* Location with enhanced styling */}
        <div className="flex items-center gap-3 text-[#235C47]/70">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#235C47]/10 to-[#235C47]/5 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-[#235C47]" />
          </div>
          <span className="text-lg">{property.location}</span>
        </div>
      </div>

      {/* Price Section */}
      <div className="flex flex-col sm:flex-row sm:items-end gap-4 pt-4 border-t border-[#235C47]/10">
        <div className="flex-1">
          <p className="text-sm text-[#235C47]/60 mb-1 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            {property.status === "sale" ? "Asking Price" : "Monthly Rent"}
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl sm:text-5xl font-serif font-bold bg-gradient-to-r from-[#235C47] to-[#1a4a38] bg-clip-text text-transparent">
              {formatPrice(property.price)}
            </p>
            {property.status === "rent" && (
              <span className="text-[#235C47]/60 text-lg">/month</span>
            )}
          </div>
        </div>

        {/* Price per sqft */}
        {property.area && property.status === "sale" && (
          <div className="px-4 py-3 bg-[#F9F7F6] rounded-xl border border-[#235C47]/10">
            <p className="text-sm text-[#235C47]/60">Price per Sq Ft</p>
            <p className="text-lg font-bold text-[#235C47]">
              ${Math.round(property.price / property.area).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
